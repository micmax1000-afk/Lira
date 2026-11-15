package app.lira.tts

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import android.util.Log
import androidx.core.app.NotificationCompat
import org.apache.commons.compress.archivers.tar.TarArchiveInputStream
import org.apache.commons.compress.compressors.bzip2.BZip2CompressorInputStream
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import kotlin.concurrent.thread

class FetchService : Service() {
    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val archive = intent?.getStringExtra(EXTRA_ARCHIVE)
        val opening = note(if (archive.isNullOrBlank()) "Download interrotto" else "Scarico la voce…", 0)
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                startForeground(NOTE_ID, opening, ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC)
            } else {
                startForeground(NOTE_ID, opening)
            }
        } catch (error: SecurityException) {
            Log.e(TAG, "notifica negata", error)
            finish(startId, archive, false, "Consenti le notifiche per scaricare")
            return START_NOT_STICKY
        }
        if (archive.isNullOrBlank()) {
            finish(startId, archive, false, "Download interrotto")
            return START_NOT_STICKY
        }
        synchronized(this) {
            if (current != null) return START_NOT_STICKY
            current = archive
        }
        percent = 0
        thread(name = "lira-fetch") {
            var ok = false
            var message = ""
            try {
                val voice = Voices.all.first { it.archive == archive }
                downloadAndUnpack(voice)
                ok = true
            } catch (error: Exception) {
                Log.e(TAG, "download fallito", error)
                message = error.message ?: "Download interrotto"
            } finally {
                finish(startId, archive, ok, message)
            }
        }
        return START_NOT_STICKY
    }

    private fun finish(startId: Int, archive: String?, ok: Boolean, message: String) {
        current = null
        percent = if (ok) 100 else -1
        if (!archive.isNullOrBlank()) {
            sendBroadcast(
                Intent(ACTION_DONE).setPackage(packageName).apply {
                    putExtra(EXTRA_ARCHIVE, archive)
                    putExtra(EXTRA_OK, ok)
                    putExtra(EXTRA_MESSAGE, message)
                },
            )
        }
        stopForeground(STOP_FOREGROUND_DETACH)
        stopSelf(startId)
    }

    private fun downloadAndUnpack(voice: LiraVoice) {
        val archive = voice.archive ?: return
        val root = File(filesDir, "voices")
        voice.hf?.let { source ->
            val fetch = { url: String, dest: File, minBytes: Long, progress: (Int) -> Unit ->
                download(url, dest, minBytes, progress)
            }
            HfPiper.prepare(voice, source, File(root, voice.dirName), cacheDir, fetch) { pct ->
                percent = pct
                val manager = getSystemService(NotificationManager::class.java)
                manager.notify(NOTE_ID, note("${voice.label} · $pct%", pct))
            }
            return
        }
        val pack = File(cacheDir, "$archive.tar.bz2")
        val url = "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/$archive.tar.bz2"
        download(url, pack) { pct ->
            percent = pct
            val manager = getSystemService(NotificationManager::class.java)
            manager.notify(NOTE_ID, note("${voice.label} · $pct%", pct))
        }
        unpack(pack, root)
        pack.delete()
        val model = File(root, "${voice.dirName}/${voice.model}")
        if (!model.isFile) error("Il pacchetto non contiene ${voice.model}")
    }

    private fun download(address: String, dest: File, onProgress: (Int) -> Unit) {
        download(address, dest, 1_000_000L, onProgress)
    }

    private fun download(address: String, dest: File, minBytes: Long, onProgress: (Int) -> Unit) {
        val partial = File(dest.parentFile, dest.name + ".part")
        partial.parentFile?.mkdirs()
        val connection = URL(address).openConnection() as HttpURLConnection
        connection.instanceFollowRedirects = true
        connection.connectTimeout = 20_000
        connection.readTimeout = 60_000
        connection.setRequestProperty("User-Agent", "Lira/1.1")
        connection.connect()
        try {
            if (connection.responseCode !in 200..299) error("Rete ${connection.responseCode}")
            val total = connection.contentLengthLong
            try {
                connection.inputStream.use { input ->
                    partial.outputStream().use { output ->
                        val buffer = ByteArray(64 * 1024)
                        var got = 0L
                        var shown = -1
                        while (true) {
                            val count = input.read(buffer)
                            if (count < 0) break
                            output.write(buffer, 0, count)
                            got += count
                            if (total > 0) {
                                val pct = ((got * 100) / total).toInt().coerceIn(0, 99)
                                if (pct != shown) {
                                    shown = pct
                                    onProgress(pct)
                                }
                            }
                        }
                    }
                }
            } catch (error: Exception) {
                partial.delete()
                throw error
            }
        } finally {
            connection.disconnect()
        }
        if (partial.length() < minBytes) error("File troppo piccolo")
        if (dest.exists()) dest.delete()
        if (!partial.renameTo(dest)) error("Non riesco a salvare il file")
    }

    private fun unpack(archive: File, root: File) {
        root.mkdirs()
        val rootPath = root.canonicalPath + File.separator
        BZip2CompressorInputStream(archive.inputStream().buffered(1 shl 20)).use { compressed ->
            TarArchiveInputStream(compressed).use { tar ->
                while (true) {
                    val entry = tar.nextTarEntry ?: break
                    val name = entry.name.removePrefix("./").trimStart('/')
                    if (name.isBlank() || name.split('/').any { it == ".." }) continue
                    val out = File(root, name)
                    val outPath = out.canonicalPath
                    if (outPath != root.canonicalPath && !outPath.startsWith(rootPath)) continue
                    if (entry.isDirectory) {
                        out.mkdirs()
                    } else {
                        out.parentFile?.mkdirs()
                        out.outputStream().use { dest ->
                            val buffer = ByteArray(64 * 1024)
                            while (true) {
                                val count = tar.read(buffer)
                                if (count < 0) break
                                dest.write(buffer, 0, count)
                            }
                        }
                    }
                }
            }
        }
    }

    private fun note(text: String, pct: Int) = NotificationCompat.Builder(this, channel()).run {
        setSmallIcon(android.R.drawable.stat_sys_download)
        setContentTitle("Lira")
        setContentText(text)
        setOngoing(true)
        setOnlyAlertOnce(true)
        if (pct in 0..100) setProgress(100, pct, false)
        build()
    }

    private fun channel(): String {
        val id = "lira-fetch"
        val manager = getSystemService(NotificationManager::class.java)
        if (manager.getNotificationChannel(id) == null) {
            manager.createNotificationChannel(
                NotificationChannel(id, "Download voci", NotificationManager.IMPORTANCE_LOW),
            )
        }
        return id
    }

    companion object {
        const val EXTRA_ARCHIVE = "archive"
        const val EXTRA_OK = "ok"
        const val EXTRA_MESSAGE = "message"
        const val ACTION_DONE = "app.lira.tts.FETCH_DONE"
        private const val TAG = "Lira"
        private const val NOTE_ID = 41

        @Volatile
        var current: String? = null

        @Volatile
        var percent: Int = 0
    }
}
