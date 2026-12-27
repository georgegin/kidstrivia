package ro.kidstrivia.app;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/** Doar o ramă pe tot ecranul: jocul propriu-zis este site-ul, ținut în telefon de Fisiere. */
public class Joc extends Activity {
  static final String SITE = "https://georgegin.github.io/kidstrivia/";
  private WebView web;
  private Lan lan;
  private Fisiere fisiere;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if (Build.VERSION.SDK_INT >= 28) getWindow().getAttributes().layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
    fisiere = new Fisiere(this);
    web = new WebView(this);
    web.setBackgroundColor(0xFF8FDCF5);
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setTextZoom(100);
    // Fără mărire din greșeală, cu două degete sau cu două atingeri
    s.setSupportZoom(false);
    s.setBuiltInZoomControls(false);
    s.setDisplayZoomControls(false);
    s.setUserAgentString(s.getUserAgentString() + " KidsTriviaApp");
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
        String u = r.getUrl().toString();
        return u.startsWith(SITE) ? fisiere.raspuns(r.getUrl().getPath().substring("/kidstrivia/".length())) : null;
      }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        if (r.getUrl().toString().startsWith(SITE)) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (Exception e) { /* nu există browser */ }
        return true;
      }
    });
    lan = new Lan(this, (ce, x) -> web.post(() -> web.evaluateJavascript("window.kidsLan&&kidsLan(" + org.json.JSONObject.quote(ce) + "," + org.json.JSONObject.quote(x) + ")", null)), () -> web.post(() -> { fisiere.aplica(); web.reload(); }));
    web.addJavascriptInterface(lan, "KidsLAN");
    setContentView(web);
    if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::inapoi);
    web.loadUrl(SITE);
    cauta();
  }
  private long cautat;
  /** Caută o versiune nouă la pornire și când revii în aplicație, cel mult o dată la zece minute. */
  private void cauta() {
    if (cautat != 0 && System.currentTimeMillis() - cautat < 600000) return;
    cautat = System.currentTimeMillis();
    fisiere.actualizeaza(() -> web.post(() -> web.evaluateJavascript("window.versiuneNoua&&versiuneNoua()", null)));
  }

  /** Butonul „înapoi” al telefonului merge un ecran în urmă; doar din meniu iese din aplicație. */
  private void inapoi() { web.evaluateJavascript("window.inapoi?inapoi():false", r -> { if (!"true".equals(r)) moveTaskToBack(true); }); }
  @Override public void onBackPressed() { inapoi(); }

  @Override public void onWindowFocusChanged(boolean are) { super.onWindowFocusChanged(are); if (are) totEcranul(); }
  private void totEcranul() {
    if (Build.VERSION.SDK_INT >= 30) {
      getWindow().setDecorFitsSystemWindows(false);
      WindowInsetsController c = getWindow().getInsetsController();
      if (c != null) { c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); c.hide(WindowInsets.Type.systemBars()); }
    } else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }
  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); cauta(); }
  @Override protected void onDestroy() { lan.inchide(); web.destroy(); super.onDestroy(); }
}
