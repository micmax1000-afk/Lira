package app.lira.tts

import android.content.Context
import android.speech.tts.Voice
import java.io.File
import java.util.Locale

enum class VoiceKind { PIPER, KOKORO }

data class LiraVoice(
    val id: String,
    val label: String,
    val language: String,
    val espeak: String,
    val dirName: String,
    val model: String,
    val kind: VoiceKind,
    val archive: String? = null,
    val sid: Int = 0,
    val voicesFile: String = "",
    val downloadBytes: Long = 0,
    val quality: Int = Voice.QUALITY_HIGH,
    val latency: Int = Voice.LATENCY_NORMAL,
)

object Voices {
    private const val KOKORO = "kokoro-multi-lang-v1_0"
    private const val KOKORO_BYTES = 349_886_476L
    private const val PIPER_BYTES = 67_200_000L

    val riccardo = LiraVoice(
        id = "it-IT-riccardo",
        label = "Riccardo",
        language = "Italiano",
        espeak = "it",
        dirName = "vits-piper-it_IT-riccardo-x_low",
        model = "it_IT-riccardo-x_low.onnx",
        kind = VoiceKind.PIPER,
        quality = Voice.QUALITY_NORMAL,
        latency = Voice.LATENCY_LOW,
    )

    val paola = LiraVoice(
        id = "it-IT-paola",
        label = "Paola",
        language = "Italiano",
        espeak = "it",
        dirName = "vits-piper-it_IT-paola-medium",
        model = "it_IT-paola-medium.onnx",
        kind = VoiceKind.PIPER,
    )

    val all = listOf(
        paola,
        riccardo,
        piper("it-IT-miro", "Miro", "Italiano", "it", "it_IT-miro-high"),
        piper("it-IT-dii", "Dii", "Italiano", "it", "it_IT-dii-high"),
        piper("en-US-lessac", "Lessac", "English", "en-us", "en_US-lessac-medium"),
        piper("en-GB-alba", "Alba", "English", "en-gb", "en_GB-alba-medium"),
        piper("es-ES-dave", "Dave", "Español", "es", "es_ES-davefx-medium"),
        piper("fr-FR-siwis", "Siwis", "Français", "fr-fr", "fr_FR-siwis-medium"),
        piper("de-DE-thorsten", "Thorsten", "Deutsch", "de", "de_DE-thorsten-medium"),
        piper("pt-BR-faber", "Faber", "Português", "pt-br", "pt_BR-faber-medium"),
        kokoro("kokoro-it-sara", "Sara", "Italiano", "it", 35),
        kokoro("kokoro-it-nicola", "Nicola", "Italiano", "it", 36),
        kokoro("kokoro-en-heart", "Heart", "English", "en-us", 3),
        kokoro("kokoro-en-adam", "Adam", "English", "en-us", 11),
        kokoro("kokoro-en-emma", "Emma", "English", "en-gb", 21),
        kokoro("kokoro-es-dora", "Dora", "Español", "es", 28),
        kokoro("kokoro-fr-siwis", "Siwis", "Français", "fr-fr", 30),
        kokoro("kokoro-pt-dora", "Dora", "Português", "pt-br", 42),
    )

    val kokoroArchive = KOKORO

    fun byId(id: String?): LiraVoice? = all.firstOrNull { it.id == id }

    fun ready(context: Context): List<LiraVoice> = all.filter { isReady(context, it) }

    fun isReady(context: Context, voice: LiraVoice): Boolean {
        if (voice.archive == null) return true
        val dir = directory(context, voice)
        if (!File(dir, voice.model).isFile) return false
        if (voice.voicesFile.isNotEmpty() && !File(dir, voice.voicesFile).isFile) return false
        return true
    }

    fun directory(context: Context, voice: LiraVoice): File {
        return if (voice.archive == null) {
            File(voice.dirName)
        } else {
            File(context.filesDir, "voices/${voice.dirName}")
        }
    }

    fun modelDir(context: Context, voice: LiraVoice): String {
        return if (voice.archive == null) voice.dirName else directory(context, voice).absolutePath
    }

    fun locale(voice: LiraVoice): Locale = when (voice.espeak) {
        "en-us" -> Locale.US
        "en-gb" -> Locale.UK
        "es" -> Locale("es", "ES")
        "fr-fr" -> Locale.FRANCE
        "de" -> Locale.GERMANY
        "pt-br" -> Locale("pt", "BR")
        else -> Locale.ITALY
    }

    fun sizeLabel(bytes: Long): String {
        val mb = (bytes + 500_000L) / 1_000_000L
        return "$mb MB"
    }

    private fun piper(
        id: String,
        label: String,
        language: String,
        espeak: String,
        voiceFile: String,
    ) = LiraVoice(
        id = id,
        label = label,
        language = language,
        espeak = espeak,
        dirName = "vits-piper-$voiceFile",
        model = "$voiceFile.onnx",
        kind = VoiceKind.PIPER,
        archive = "vits-piper-$voiceFile",
        downloadBytes = PIPER_BYTES,
    )

    private fun kokoro(
        id: String,
        label: String,
        language: String,
        espeak: String,
        sid: Int,
    ) = LiraVoice(
        id = id,
        label = label,
        language = language,
        espeak = espeak,
        dirName = KOKORO,
        model = "model.onnx",
        kind = VoiceKind.KOKORO,
        archive = KOKORO,
        sid = sid,
        voicesFile = "voices.bin",
        downloadBytes = KOKORO_BYTES,
        quality = Voice.QUALITY_VERY_HIGH,
    )
}

object Prefs {
    private const val FILE = "lira"
    private const val KEY = "voice"

    fun get(context: Context): String {
        return context.getSharedPreferences(FILE, Context.MODE_PRIVATE)
            .getString(KEY, Voices.paola.id)
            ?: Voices.paola.id
    }

    fun set(context: Context, id: String) {
        context.getSharedPreferences(FILE, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY, id)
            .apply()
    }
}
