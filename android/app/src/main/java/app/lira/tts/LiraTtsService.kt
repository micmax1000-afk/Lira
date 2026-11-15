package app.lira.tts

import android.media.AudioFormat
import android.speech.tts.SynthesisCallback
import android.speech.tts.SynthesisRequest
import android.speech.tts.TextToSpeech
import android.speech.tts.TextToSpeechService
import android.speech.tts.Voice
import android.util.Log
import java.util.Locale

class LiraTtsService : TextToSpeechService() {
    @Volatile
    private var stopRequested = false

    override fun onIsLanguageAvailable(lang: String?, country: String?, variant: String?): Int {
        return support(lang, country)
    }

    override fun onGetLanguage(): Array<String> = arrayOf("ita", "ITA", "")

    override fun onLoadLanguage(lang: String?, country: String?, variant: String?): Int {
        return support(lang, country)
    }

    override fun onStop() {
        stopRequested = true
    }

    override fun onGetVoices(): List<Voice> {
        return Voices.ready(this).map { voice ->
            Voice(
                voice.id,
                Voices.locale(voice),
                voice.quality,
                voice.latency,
                false,
                emptySet(),
            )
        }
    }

    override fun onIsValidVoiceName(voiceName: String?): Int {
        val voice = Voices.byId(voiceName)
        return if (voice != null && Voices.isReady(this, voice)) {
            TextToSpeech.SUCCESS
        } else {
            TextToSpeech.ERROR
        }
    }

    override fun onLoadVoice(voiceName: String?): Int {
        val voice = Voices.byId(voiceName)
        return if (voice != null && Voices.isReady(this, voice)) {
            TextToSpeech.SUCCESS
        } else {
            TextToSpeech.ERROR
        }
    }

    override fun onGetDefaultVoiceNameFor(lang: String?, country: String?, variant: String?): String? {
        val saved = Voices.byId(Prefs.get(this))
        if (saved != null && Voices.isReady(this, saved) && sameLanguage(saved, lang)) {
            return saved.id
        }
        val ready = Voices.ready(this).filter { sameLanguage(it, lang) }
        if (ready.isEmpty()) return null
        val region = country?.lowercase().orEmpty()
        val local = ready.firstOrNull { Voices.locale(it).country.equals(region, true) }
        return (local ?: ready.first()).id
    }

    override fun onSynthesizeText(request: SynthesisRequest?, callback: SynthesisCallback?) {
        if (request == null || callback == null) return
        stopRequested = false
        if (support(request.language, request.country) == TextToSpeech.LANG_NOT_SUPPORTED) {
            callback.error()
            return
        }
        val text = request.charSequenceText?.toString().orEmpty().trim()
        val voice = Voices.byId(request.voiceName)
            ?: Voices.byId(Prefs.get(this))
            ?: Voices.riccardo
        if (!Voices.isReady(this, voice)) {
            callback.error()
            return
        }
        val speed = (request.speechRate.takeIf { it > 0 } ?: 100) / 100f
        if (text.isEmpty()) {
            callback.start(16000, AudioFormat.ENCODING_PCM_16BIT, 1)
            callback.done()
            return
        }
        try {
            var started = false
            Engine.speak(
                context = this,
                voice = voice,
                text = text,
                speed = speed,
                onReady = { sampleRate ->
                    callback.start(sampleRate, AudioFormat.ENCODING_PCM_16BIT, 1)
                    started = true
                },
                onSamples = { samples ->
                if (stopRequested) return@speak 0
                val pcm = pcm16(samples)
                var offset = 0
                val max = callback.maxBufferSize.coerceAtLeast(2) and 1.inv()
                while (offset < pcm.size) {
                    if (stopRequested) return@speak 0
                    val count = minOf(max, pcm.size - offset)
                    callback.audioAvailable(pcm, offset, count)
                    offset += count
                }
                1
            },
            )
            if (!started) callback.start(16000, AudioFormat.ENCODING_PCM_16BIT, 1)
            callback.done()
        } catch (error: Exception) {
            Log.e(TAG, "sintesi fallita", error)
            callback.error()
        }
    }

    private fun support(lang: String?, country: String?): Int {
        val ready = Voices.ready(this).filter { sameLanguage(it, lang) }
        if (ready.isEmpty()) return TextToSpeech.LANG_NOT_SUPPORTED
        val region = country?.lowercase().orEmpty()
        val countryOk = region.isEmpty() || ready.any {
            Voices.locale(it).country.equals(region, true)
        }
        return if (countryOk) TextToSpeech.LANG_COUNTRY_AVAILABLE else TextToSpeech.LANG_AVAILABLE
    }

    private fun sameLanguage(voice: LiraVoice, lang: String?): Boolean {
        val code = lang?.lowercase().orEmpty()
        val voiceCode = voice.espeak.substringBefore('-')
        return code == voiceCode || code == iso3(voiceCode)
    }

    private fun iso3(code: String): String = when (code) {
        "it" -> "ita"
        "en" -> "eng"
        "es" -> "spa"
        "fr" -> "fra"
        "de" -> "deu"
        "pt" -> "por"
        else -> code
    }

    private fun pcm16(audio: FloatArray): ByteArray {
        val bytes = ByteArray(audio.size * 2)
        for (index in audio.indices) {
            val sample = (audio[index].coerceIn(-1f, 1f) * 32767f).toInt()
            bytes[index * 2] = sample.toByte()
            bytes[index * 2 + 1] = (sample shr 8).toByte()
        }
        return bytes
    }

    private companion object {
        const val TAG = "Lira"
    }
}
