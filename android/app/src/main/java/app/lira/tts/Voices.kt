package app.lira.tts

import android.content.Context
import android.speech.tts.Voice

data class LiraVoice(
    val id: String,
    val label: String,
    val dir: String,
    val model: String,
    val quality: Int,
    val latency: Int,
)

object Voices {
    val riccardo = LiraVoice(
        id = "it-IT-riccardo",
        label = "Riccardo",
        dir = "vits-piper-it_IT-riccardo-x_low",
        model = "it_IT-riccardo-x_low.onnx",
        quality = Voice.QUALITY_NORMAL,
        latency = Voice.LATENCY_LOW,
    )

    val paola = LiraVoice(
        id = "it-IT-paola",
        label = "Paola",
        dir = "vits-piper-it_IT-paola-medium",
        model = "it_IT-paola-medium.onnx",
        quality = Voice.QUALITY_HIGH,
        latency = Voice.LATENCY_NORMAL,
    )

    val all = listOf(riccardo, paola)

    fun byId(id: String?): LiraVoice? = all.firstOrNull { it.id == id }
}

object Prefs {
    private const val FILE = "lira"
    private const val KEY = "voice"

    fun get(context: Context): String {
        return context.getSharedPreferences(FILE, Context.MODE_PRIVATE)
            .getString(KEY, Voices.riccardo.id)
            ?: Voices.riccardo.id
    }

    fun set(context: Context, id: String) {
        context.getSharedPreferences(FILE, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY, id)
            .apply()
    }
}
