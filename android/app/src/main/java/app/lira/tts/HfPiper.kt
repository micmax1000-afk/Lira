package app.lira.tts

import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.File

/**
 * Turns a Piper voice from Hugging Face (.onnx + .onnx.json) into what sherpa-onnx reads:
 * a tokens.txt built from the phoneme map, and the model metadata sherpa expects.
 *
 * The metadata is appended to the end of the .onnx file. ONNX files are protobuf, and
 * protobuf merges repeated fields that appear later, so the model itself is left untouched.
 */
object HfPiper {
    private const val METADATA_FIELD_TAG = 0x72 // ModelProto.metadata_props = 14, length-delimited

    fun prepare(
        voice: LiraVoice,
        source: HfSource,
        dir: File,
        cache: File,
        download: (url: String, dest: File, minBytes: Long, onProgress: (Int) -> Unit) -> Unit,
        onProgress: (Int) -> Unit,
    ) {
        val jsonFile = File(cache, "${voice.dirName}.onnx.json")
        download(source.url(source.json), jsonFile, 100L) {}
        val config = JSONObject(jsonFile.readText())

        val onnxFile = File(cache, "${voice.dirName}.onnx")
        download(source.url(source.onnx), onnxFile, 1_000_000L, onProgress)

        try {
            val tokens = tokens(config.getJSONObject("phoneme_id_map"))
            val metadata = metadata(config, voice.espeak)
            onnxFile.appendBytes(metadata)

            dir.deleteRecursively()
            dir.mkdirs()
            File(dir, "tokens.txt").writeText(tokens)
            jsonFile.copyTo(File(dir, "${voice.model}.json"), overwrite = true)
            // The model goes last: Voices.isReady looks for it.
            val model = File(dir, voice.model)
            if (!onnxFile.renameTo(model)) {
                onnxFile.copyTo(model, overwrite = true)
            }
        } finally {
            onnxFile.delete()
            jsonFile.delete()
        }
    }

    private fun tokens(map: JSONObject): String {
        val out = StringBuilder()
        for (symbol in map.keys()) {
            if (symbol == "\n") continue
            // sherpa-onnx reads one code point per token. Multi-character entries such as
            // "aɪ" are only used when a voice declares vowel clusters, which these do not.
            if (symbol.codePointCount(0, symbol.length) != 1) continue
            val value = map.get(symbol)
            val id = if (value is JSONArray) value.getInt(0) else (value as Number).toInt()
            out.append(symbol).append(' ').append(id).append('\n')
        }
        return out.toString()
    }

    private fun metadata(config: JSONObject, fallbackVoice: String): ByteArray {
        val espeak = config.optJSONObject("espeak")?.optString("voice").orEmpty().ifBlank { fallbackVoice }
        val entries = linkedMapOf(
            "model_type" to "vits",
            "comment" to "piper",
            "language" to "Italian",
            "voice" to espeak,
            "version" to "1",
            "has_espeak" to "1",
            "has_g2pw" to "0",
            "n_speakers" to config.optInt("num_speakers", 1).toString(),
            "sample_rate" to config.getJSONObject("audio").getInt("sample_rate").toString(),
        )
        val out = ByteArrayOutputStream()
        for ((key, value) in entries) {
            val inner = ByteArrayOutputStream()
            field(inner, 0x0a, key.toByteArray())
            field(inner, 0x12, value.toByteArray())
            field(out, METADATA_FIELD_TAG, inner.toByteArray())
        }
        return out.toByteArray()
    }

    private fun field(out: ByteArrayOutputStream, tag: Int, bytes: ByteArray) {
        out.write(tag)
        varint(out, bytes.size)
        out.write(bytes)
    }

    private fun varint(out: ByteArrayOutputStream, value: Int) {
        var n = value
        while (n >= 0x80) {
            out.write((n and 0x7f) or 0x80)
            n = n ushr 7
        }
        out.write(n)
    }
}
