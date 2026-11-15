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
    private var loadedId: String? = null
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
            val phonemes = phonemes(engine, text)
            if (phonemes.isEmpty()) return
            val config = GenerationConfig(
                speed = speed.coerceIn(0.5f, 2f),
                sid = 0,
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
        if (current != null && loadedId == voice.id) return current
        current?.release()
        tts = null
        loadedId = null
        val config = getOfflineTtsConfig(
            modelDir = voice.dir,
            modelName = voice.model,
            dataDir = "",
            numThreads = 2,
        )
        val created = OfflineTts(assetManager = context.assets, config = config)
        tts = created
        loadedId = voice.id
        Log.i(TAG, "voce caricata ${voice.id} lang=${created.lang()}")
        return created
    }

    private fun phonemes(engine: OfflineTts, text: String): Array<IntArray> {
        val reported = engine.lang().lowercase()
        val espeak = if (reported.isBlank() || reported.startsWith("it")) {
            "it"
        } else {
            reported.substringBefore('_').substringBefore('-')
        }
        val result = piperPhonemizeText(text, espeak)
            ?: error("Impossibile preparare la pronuncia")
        try {
            if (result.numSentences <= 0) return emptyArray()
            return Array(result.numSentences) { index -> result.getPhonemes(index) }
        } finally {
            result.close()
        }
    }
}
