package kr.studio93.studio_update

import android.app.Activity
import android.app.AlertDialog
import android.content.Context
import android.content.Intent
import android.content.res.Configuration
import android.net.Uri
import android.os.Build
import io.flutter.embedding.engine.plugins.FlutterPlugin
import io.flutter.embedding.engine.plugins.activity.ActivityAware
import io.flutter.embedding.engine.plugins.activity.ActivityPluginBinding
import io.flutter.plugin.common.MethodCall
import io.flutter.plugin.common.MethodChannel

/** 시스템 AlertDialog로 업데이트를 묻고 스토어를 연다. 판단은 Dart 쪽이 한다. */
class StudioUpdatePlugin : FlutterPlugin, ActivityAware, MethodChannel.MethodCallHandler {
    private lateinit var channel: MethodChannel
    private lateinit var context: Context
    private var activity: Activity? = null

    override fun onAttachedToEngine(binding: FlutterPlugin.FlutterPluginBinding) {
        context = binding.applicationContext
        channel = MethodChannel(binding.binaryMessenger, "studio_update")
        channel.setMethodCallHandler(this)
    }

    override fun onDetachedFromEngine(binding: FlutterPlugin.FlutterPluginBinding) {
        channel.setMethodCallHandler(null)
    }

    override fun onAttachedToActivity(binding: ActivityPluginBinding) {
        activity = binding.activity
    }

    override fun onDetachedFromActivityForConfigChanges() {
        activity = null
    }

    override fun onReattachedToActivityForConfigChanges(binding: ActivityPluginBinding) {
        activity = binding.activity
    }

    override fun onDetachedFromActivity() {
        activity = null
    }

    private val prefs get() = context.getSharedPreferences("studio_update", Context.MODE_PRIVATE)

    override fun onMethodCall(call: MethodCall, result: MethodChannel.Result) {
        when (call.method) {
            "version" -> result.success(versionName())
            "getDismissed" -> result.success(prefs.getString("dismissed", null))
            "setDismissed" -> {
                prefs.edit().putString("dismissed", call.argument<String>("version")).apply()
                result.success(null)
            }
            "open" -> result.success(open(call.argument<String>("url") ?: ""))
            "alert" -> alert(call, result)
            else -> result.notImplemented()
        }
    }

    private fun versionName(): String {
        val pm = context.packageManager
        val info = if (Build.VERSION.SDK_INT >= 33) {
            pm.getPackageInfo(context.packageName, android.content.pm.PackageManager.PackageInfoFlags.of(0))
        } else {
            @Suppress("DEPRECATION")
            pm.getPackageInfo(context.packageName, 0)
        }
        return info.versionName ?: ""
    }

    private fun open(url: String): Boolean {
        val host = activity ?: return false
        return try {
            host.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
            true
        } catch (e: Exception) {
            false
        }
    }

    /** 버튼 하나 또는 둘. 누른 버튼 번호(0 = later, 1 = update)를 돌려준다. 닫히면 -1. */
    private fun alert(call: MethodCall, result: MethodChannel.Result) {
        val host = activity
        if (host == null || host.isFinishing) {
            result.success(-1)
            return
        }
        val later = call.argument<String>("later")
        val night = (host.resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK) ==
            Configuration.UI_MODE_NIGHT_YES
        val theme = if (night) {
            android.R.style.Theme_DeviceDefault_Dialog_Alert
        } else {
            android.R.style.Theme_DeviceDefault_Light_Dialog_Alert
        }
        var answered = false
        fun answer(i: Int) {
            if (!answered) {
                answered = true
                result.success(i)
            }
        }
        host.runOnUiThread {
            val builder = AlertDialog.Builder(host, theme)
                .setTitle(call.argument<String>("title"))
                .setMessage(call.argument<String>("message"))
                .setPositiveButton(call.argument<String>("update")) { _, _ -> answer(1) }
                .setCancelable(later != null)
                .setOnDismissListener { answer(-1) }
            if (later != null) builder.setNegativeButton(later) { _, _ -> answer(0) }
            builder.show()
        }
    }
}
