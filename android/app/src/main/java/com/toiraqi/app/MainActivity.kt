package com.toiraqi.app

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.*
import android.widget.FrameLayout

class MainActivity : Activity() {
    private lateinit var web: WebView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val site = getString(R.string.site_url)
        val siteHost = Uri.parse(site).host

        web = WebView(this)
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.settings.allowFileAccess = false
        web.settings.allowContentAccess = false

        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val url = request.url
                val host = url.host ?: ""
                val inside = url.scheme == "https" &&
                    (host == siteHost || host == "github.com" || host.endsWith(".supabase.co"))
                if (!inside && url.scheme in listOf("https", "mailto")) {
                    try { startActivity(Intent(Intent.ACTION_VIEW, url)) } catch (_: ActivityNotFoundException) {}
                }
                return !inside
            }

            override fun onReceivedError(view: WebView, request: WebResourceRequest, error: WebResourceError) {
                if (!request.isForMainFrame) return
                view.loadDataWithBaseURL(
                    null,
                    "<meta charset='utf-8'><body dir='rtl' style='background:#15151a;color:#fff;text-align:center;padding-top:40vh'>" +
                        "<p>تعذر الاتصال</p><a style='color:#a855f7' href='$site'>إعادة المحاولة</a>",
                    "text/html", "utf-8", null
                )
            }
        }

        val root = FrameLayout(this)
        root.fitsSystemWindows = true
        root.addView(web)
        setContentView(root)

        if (savedInstanceState == null || web.restoreState(savedInstanceState) == null) web.loadUrl(site)
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        web.saveState(outState)
    }

    override fun onPause() {
        CookieManager.getInstance().flush()
        super.onPause()
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (web.canGoBack()) web.goBack() else super.onBackPressed()
    }

    override fun onDestroy() {
        web.destroy()
        super.onDestroy()
    }
}
