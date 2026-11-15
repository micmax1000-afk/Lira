package app.lira.tts

import android.content.ActivityNotFoundException
import android.content.Intent
import android.os.Bundle
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.view.View
import android.widget.AdapterView
import android.widget.ArrayAdapter
import android.widget.Button
import android.widget.EditText
import android.widget.Spinner
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import java.util.Locale

class MainActivity : AppCompatActivity() {
    private var tts: TextToSpeech? = null
    private lateinit var status: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        status = findViewById(R.id.status)
        val voice = findViewById<Spinner>(R.id.voice)
        val text = findViewById<EditText>(R.id.text)
        val labels = Voices.all.map { it.label }
        voice.adapter = ArrayAdapter(this, android.R.layout.simple_spinner_dropdown_item, labels)
        val saved = Voices.byId(Prefs.get(this)) ?: Voices.riccardo
        voice.setSelection(Voices.all.indexOf(saved))
        voice.onItemSelectedListener = object : AdapterView.OnItemSelectedListener {
            override fun onItemSelected(parent: AdapterView<*>?, view: View?, position: Int, id: Long) {
                Prefs.set(this@MainActivity, Voices.all[position].id)
                applyVoice()
            }

            override fun onNothingSelected(parent: AdapterView<*>?) = Unit
        }

        findViewById<Button>(R.id.listen).setOnClickListener {
            val line = text.text?.toString()?.trim().orEmpty()
            if (line.isEmpty()) return@setOnClickListener
            status.setText(R.string.status_loading)
            speak(line)
        }
        findViewById<Button>(R.id.stop).setOnClickListener {
            tts?.stop()
            status.setText(R.string.status_ready)
        }
        findViewById<Button>(R.id.settings).setOnClickListener { openTtsSettings() }
    }

    private fun speak(line: String) {
        val engine = tts
        if (engine == null) {
            tts = TextToSpeech(this, { result ->
                if (result == TextToSpeech.SUCCESS) {
                    applyVoice()
                    speak(line)
                } else {
                    status.setText(R.string.status_error)
                }
            }, packageName)
            return
        }
        engine.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
            override fun onStart(utteranceId: String?) {
                runOnUiThread { status.setText(R.string.status_speaking) }
            }

            override fun onDone(utteranceId: String?) {
                runOnUiThread { status.setText(R.string.status_ready) }
            }

            @Deprecated("Deprecated in Java")
            override fun onError(utteranceId: String?) {
                runOnUiThread { status.setText(R.string.status_error) }
            }
        })
        engine.speak(line, TextToSpeech.QUEUE_FLUSH, null, "lira")
    }

    private fun applyVoice() {
        val engine = tts ?: return
        engine.language = Locale.ITALY
        val wanted = Voices.byId(Prefs.get(this))?.id ?: return
        val match = engine.voices?.firstOrNull { it.name == wanted } ?: return
        engine.voice = match
    }

    private fun openTtsSettings() {
        try {
            startActivity(Intent("com.android.settings.TTS_SETTINGS"))
        } catch (_: ActivityNotFoundException) {
            status.setText(R.string.status_error)
        }
    }

    override fun onDestroy() {
        tts?.stop()
        tts?.shutdown()
        tts = null
        super.onDestroy()
    }
}
