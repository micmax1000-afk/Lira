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
        return italian(lang, country)
    }

    override fun onGetLanguage(): Array<String> = arrayOf("ita", "ITA", "")

    override fun onLoadLanguage(lang: String?, country: String?, variant: String?): Int {
        return italian(lang, country)
    }

    override fun onStop() {
        stopRequested = true
    }

    override fun onGetVoices(): List<Voice> {
        return Voices.all.map { voice ->
            Voice(voice.id, Locale.ITALY, voice.quality, voice.latency, false, emptySet())
        }
    }

    override fun onIsValidVoiceName(voiceName: String?): Int {
        return if (Voices.byId(voiceName) != null) TextToSpeech.SUCCESS else TextToSpeech.ERROR
    }

    override fun onLoadVoice(voiceName: String?): Int {
        return if (Voices.byId(voiceName) != null) TextToSpeech.SUCCESS else TextToSpeech.ERROR
    }

    override fun onGetDefaultVoiceNameFor(lang: String?, country: String?, variant: String?): String? {
        if (italian(lang, country) == TextToSpeech.LANG_NOT_SUPPORTED) return null
        return Voices.byId(Prefs.get(this))?.id ?: Voices.riccardo.id
    }

    override fun onSynthesizeText(request: SynthesisRequest?, callback: SynthesisCallback?) {
        if (request == null || callback == null) return
        stopRequested = false
        if (italian(request.language, request.country) == TextToSpeech.LANG_NOT_SUPPORTED) {
            callback.error()
            return
        }
        val text = request.charSequenceText?.toString().orEmpty().trim()
        val voice = Voices.byId(request.voiceName)
            ?: Voices.byId(Prefs.get(this))
            ?: Voices.riccardo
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

    private fun italian(lang: String?, country: String?): Int {
        val language = lang?.lowercase().orEmpty()
        if (language != "it" && language != "ita") return TextToSpeech.LANG_NOT_SUPPORTED
        val region = country?.lowercase().orEmpty()
        return if (region.isEmpty() || region == "it" || region == "ita") {
            TextToSpeech.LANG_COUNTRY_AVAILABLE
        } else {
            TextToSpeech.LANG_AVAILABLE
        }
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
