package app.lira.tts

import android.content.Context
import android.util.Log
import com.github.csukuangfj.piper.phonemize.piperPhonemizeInitialize
import com.github.csukuangfj.piper.phonemize.piperPhonemizeText
import com.k2fsa.sherpa.onnx.GenerationConfig
import com.k2fsa.sherpa.onnx.OfflineTts
import com.k2fsa.sherpa.onnx.getOfflineTtsConfig

object Engine {
    private const val TAG = "Lira"
    private val lock = Any()
    private var tts: OfflineTts? = null
    private var loadedKey: String? = null
    private var phonemizerReady = false

    fun speak(
        context: Context,
        voice: LiraVoice,
        text: String,
        speed: Float,
        onReady: (sampleRate: Int) -> Unit,
        onSamples: (FloatArray) -> Int,
    ) {
        synchronized(lock) {
            val engine = loadLocked(context.applicationContext, voice)
            onReady(engine.sampleRate())
            val phonemes = phonemes(voice, text)
            if (phonemes.isEmpty()) return
            val config = GenerationConfig(
                speed = speed.coerceIn(0.5f, 2f),
                sid = voice.sid,
                phonemeCodepoints = phonemes,
            )
            engine.generateWithConfigAndCallback(
                text = "",
                config = config,
                callback = onSamples,
            )
        }
    }

    private fun loadLocked(context: Context, voice: LiraVoice): OfflineTts {
        if (!phonemizerReady) {
            piperPhonemizeInitialize(context)
            phonemizerReady = true
        }
        val current = tts
        val key = "${voice.kind}:${voice.dirName}"
        if (current != null && loadedKey == key) return current
        current?.release()
        tts = null
        loadedKey = null
        val config = if (voice.kind == VoiceKind.KOKORO) {
            getOfflineTtsConfig(
                modelDir = Voices.modelDir(context, voice),
                modelName = voice.model,
                voices = voice.voicesFile,
                dataDir = "",
                numThreads = 2,
            )
        } else {
            getOfflineTtsConfig(
                modelDir = Voices.modelDir(context, voice),
                modelName = voice.model,
                dataDir = "",
                numThreads = 2,
            )
        }
        voice.noiseScale?.let { config.model.vits.noiseScale = it }
        voice.noiseScaleW?.let { config.model.vits.noiseScaleW = it }
        val created = if (voice.archive == null) {
            OfflineTts(assetManager = context.assets, config = config)
        } else {
            OfflineTts(assetManager = null, config = config)
        }
        tts = created
        loadedKey = key
        Log.i(TAG, "voce caricata ${voice.id} lang=${created.lang()}")
        return created
    }

    private fun phonemes(voice: LiraVoice, text: String): Array<IntArray> {
        val result = piperPhonemizeText(text, voice.espeak)
            ?: error("Impossibile preparare la pronuncia")
        try {
            if (result.numSentences <= 0) return emptyArray()
            return Array(result.numSentences) { index -> result.getPhonemes(index) }
        } finally {
            result.close()
        }
    }
}
