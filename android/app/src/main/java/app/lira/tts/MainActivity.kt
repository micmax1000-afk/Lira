package app.lira.tts

import android.Manifest
import android.content.ActivityNotFoundException
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioTrack
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.View
import android.widget.AdapterView
import android.widget.ArrayAdapter
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.Spinner
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import kotlin.concurrent.thread

class MainActivity : AppCompatActivity() {
    private lateinit var status: TextView
    private lateinit var voice: Spinner
    private var readyIds: List<String> = emptyList()
    private var bindingVoices = false
    private var playToken = 0
    private var track: AudioTrack? = null
    private val handler = Handler(Looper.getMainLooper())
    private val tick = object : Runnable {
        override fun run() {
            if (FetchService.current != null) {
                fillCatalog()
                handler.postDelayed(this, 700)
            }
        }
    }
    private val done = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            val ok = intent?.getBooleanExtra(FetchService.EXTRA_OK, false) == true
            val message = intent?.getStringExtra(FetchService.EXTRA_MESSAGE).orEmpty()
            status.text = if (ok) {
                "Voce scaricata. Se non la vedi nelle impostazioni, esci e rientra."
            } else {
                message.ifBlank { "Download interrotto" }
            }
            bindVoices()
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        status = findViewById(R.id.status)
        voice = findViewById(R.id.voice)
        val text = findViewById<EditText>(R.id.text)
        voice.onItemSelectedListener = object : AdapterView.OnItemSelectedListener {
            override fun onItemSelected(parent: AdapterView<*>?, view: View?, position: Int, id: Long) {
                if (bindingVoices) return
                val selected = Voices.ready(this@MainActivity).getOrNull(position) ?: return
                Prefs.set(this@MainActivity, selected.id)
            }

            override fun onNothingSelected(parent: AdapterView<*>?) = Unit
        }
        bindVoices()

        findViewById<Button>(R.id.listen).setOnClickListener {
            val line = text.text?.toString()?.trim().orEmpty()
            if (line.isEmpty()) return@setOnClickListener
            status.setText(R.string.status_loading)
            speak(line)
        }
        findViewById<Button>(R.id.stop).setOnClickListener {
            stopPlayback()
            status.setText(R.string.status_ready)
        }
        findViewById<Button>(R.id.settings).setOnClickListener { openTtsSettings() }
    }

    override fun onStart() {
        super.onStart()
        ContextCompat.registerReceiver(
            this,
            done,
            IntentFilter(FetchService.ACTION_DONE),
            ContextCompat.RECEIVER_NOT_EXPORTED,
        )
        bindVoices()
        if (FetchService.current != null) handler.post(tick)
    }

    override fun onStop() {
        handler.removeCallbacks(tick)
        unregisterReceiver(done)
        super.onStop()
    }

    private fun bindVoices() {
        val ready = Voices.ready(this)
        val ids = ready.map { it.id }
        if (ids != readyIds) {
            readyIds = ids
            bindingVoices = true
            voice.adapter = ArrayAdapter(
                this,
                R.layout.spinner_item,
                ready.map { "${it.label} · ${it.language}" },
            ).also { it.setDropDownViewResource(R.layout.spinner_dropdown) }
            val saved = ready.indexOfFirst { it.id == Prefs.get(this) }.coerceAtLeast(0)
            voice.setSelection(saved)
            voice.post { bindingVoices = false }
        }
        fillCatalog()
    }

    private fun fillCatalog() {
        val catalog = findViewById<LinearLayout>(R.id.catalog)
        catalog.removeAllViews()
        val pending = Voices.all.filter { it.archive != null && !Voices.isReady(this, it) }
        val piper = pending.filter { it.kind == VoiceKind.PIPER }
        val kokoro = pending.filter { it.kind == VoiceKind.KOKORO }
        if (piper.isEmpty() && kokoro.isEmpty()) {
            catalog.addView(line("Tutte le voci di questo elenco sono sul telefono."))
            return
        }
        piper.forEach { voice -> catalog.addView(voiceRow(voice)) }
        if (kokoro.isNotEmpty()) {
            catalog.addView(section(getString(R.string.kokoro_title)))
            catalog.addView(line(getString(R.string.kokoro_body)))
            catalog.addView(line(kokoro.joinToString(" · ") { "${it.label} (${it.language})" }))
            val sample = kokoro.first()
            val button = Button(this).apply {
                text = buttonLabel(sample)
                setOnClickListener { download(sample) }
            }
            catalog.addView(button)
        }
    }

    private fun voiceRow(voice: LiraVoice): LinearLayout {
        return LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = android.view.Gravity.CENTER_VERTICAL
            setPadding(0, 8, 0, 8)
            addView(
                TextView(this@MainActivity).apply {
                    layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
                    text = "${voice.label} · ${voice.language} · ${Voices.sizeLabel(voice.downloadBytes)}"
                    setTextColor(getColor(R.color.ink))
                    textSize = 16f
                },
            )
            addView(
                Button(this@MainActivity).apply {
                    text = buttonLabel(voice)
                    setOnClickListener { download(voice) }
                },
            )
        }
    }

    private fun buttonLabel(voice: LiraVoice): String {
        val archive = voice.archive
        return if (archive != null && FetchService.current == archive) {
            "Scarico ${FetchService.percent}%"
        } else {
            getString(R.string.download)
        }
    }

    private fun download(voice: LiraVoice) {
        val archive = voice.archive ?: return
        if (FetchService.current != null) return
        if (Build.VERSION.SDK_INT >= 33 &&
            ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) !=
            PackageManager.PERMISSION_GRANTED
        ) {
            status.text = "Consenti le notifiche, poi premi Scarica di nuovo."
            requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), 41)
            return
        }
        status.text = "Scarico ${voice.label}. Puoi lasciare Lira aperta."
        val intent = Intent(this, FetchService::class.java).putExtra(FetchService.EXTRA_ARCHIVE, archive)
        ContextCompat.startForegroundService(this, intent)
        handler.post(tick)
    }

    private fun section(text: String): TextView {
        return TextView(this).apply {
            this.text = text
            setTextColor(getColor(R.color.accent))
            textSize = 16f
            setPadding(0, 24, 0, 4)
        }
    }

    private fun line(text: String): TextView {
        return TextView(this).apply {
            this.text = text
            setTextColor(getColor(R.color.ink))
            textSize = 15f
            setPadding(0, 4, 0, 4)
        }
    }

    private fun speak(line: String) {
        val selected = Voices.ready(this).getOrNull(voice.selectedItemPosition) ?: Voices.riccardo
        Prefs.set(this, selected.id)
        stopPlayback()
        val token = playToken
        thread(name = "lira-play") {
            var local: AudioTrack? = null
            try {
                Engine.speak(
                    context = applicationContext,
                    voice = selected,
                    text = line,
                    speed = 1f,
                    onReady = { sampleRate ->
                        if (token != playToken) return@speak
                        val min = AudioTrack.getMinBufferSize(
                            sampleRate,
                            AudioFormat.CHANNEL_OUT_MONO,
                            AudioFormat.ENCODING_PCM_16BIT,
                        )
                        local = AudioTrack.Builder()
                            .setAudioAttributes(
                                AudioAttributes.Builder()
                                    .setUsage(AudioAttributes.USAGE_MEDIA)
                                    .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                                    .build(),
                            )
                            .setAudioFormat(
                                AudioFormat.Builder()
                                    .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                                    .setSampleRate(sampleRate)
                                    .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                                    .build(),
                            )
                            .setBufferSizeInBytes(min.coerceAtLeast(sampleRate))
                            .setTransferMode(AudioTrack.MODE_STREAM)
                            .build()
                        local?.play()
                        track = local
                        runOnUiThread {
                            if (token == playToken) status.setText(R.string.status_speaking)
                        }
                    },
                    onSamples = { samples ->
                        if (token != playToken) return@speak 0
                        val pcm = pcm16(samples)
                        val written = local?.write(pcm, 0, pcm.size) ?: 0
                        if (written < 0) 0 else 1
                    },
                )
                if (token == playToken) {
                    local?.stop()
                    runOnUiThread { status.setText(R.string.status_ready) }
                }
            } catch (_: Exception) {
                runOnUiThread {
                    if (token == playToken) status.setText(R.string.status_error)
                }
            } finally {
                if (track === local) track = null
                local?.release()
            }
        }
    }

    private fun stopPlayback() {
        playToken += 1
        val current = track
        track = null
        current?.pause()
        current?.flush()
        current?.release()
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

    private fun openTtsSettings() {
        try {
            startActivity(Intent("com.android.settings.TTS_SETTINGS"))
        } catch (_: ActivityNotFoundException) {
            status.setText(R.string.status_error)
        }
    }

    override fun onDestroy() {
        stopPlayback()
        super.onDestroy()
    }
}
