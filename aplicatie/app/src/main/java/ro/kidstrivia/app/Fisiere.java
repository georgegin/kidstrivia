package ro.kidstrivia.app;

import android.content.Context;
import android.webkit.WebResourceResponse;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.*;
import org.json.JSONObject;

/**
 * Ține site-ul în telefon. Aplicația vine cu o copie; la fiecare pornire caută pe site o versiune nouă,
 * descarcă doar fișierele schimbate și anunță jocul, care trece pe versiunea nouă când se află în meniu. Așa, jocul se schimbă fără alt APK.
 */
class Fisiere {
  private final Context c;
  private final File dir;
  private JSONObject inclus = new JSONObject(), nouGata;
  private volatile JSONObject activ;

  Fisiere(Context c) {
    this.c = c;
    dir = new File(c.getFilesDir(), "site");
    dir.mkdirs();
    try { inclus = new JSONObject(text(c.getAssets().open("versiune.json"))); } catch (Exception e) { /* rămâne gol */ }
    activ = inclus;
    // O aplicație nou instalată peste cea veche poate aduce ea versiunea mai nouă
    String app = "";
    try { app = String.valueOf(c.getPackageManager().getPackageInfo(c.getPackageName(), 0).lastUpdateTime); } catch (Exception e) { /* fără */ }
    File a = new File(dir, "activ.json");
    try { JSONObject o = new JSONObject(text(new FileInputStream(a))); if (app.equals(o.optString("app"))) activ = o; } catch (Exception e) { /* încă nu s-a descărcat nimic */ }
    this.app = app;
  }
  private final String app;

  WebResourceResponse raspuns(String nume) {
    if (nume.isEmpty()) nume = "index.html";
    try {
      InputStream in = deschide(nume);
      Map<String, String> h = new HashMap<>();
      h.put("Cache-Control", "no-cache");
      return new WebResourceResponse(tip(nume), nume.matches(".*\\.(html|js|css|json|webmanifest)") ? "utf-8" : null, 200, "OK", h, in);
    } catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Lipsa", new HashMap<>(), new ByteArrayInputStream(new byte[0])); }
  }
  private InputStream deschide(String nume) throws IOException {
    JSONObject f = activ.optJSONObject("fisiere");
    String s = f == null ? "" : f.optString(nume);
    File x = new File(dir, s);
    return !s.isEmpty() && x.isFile() ? new FileInputStream(x) : c.getAssets().open(nume);
  }
  private static String tip(String n) {
    String e = n.substring(n.lastIndexOf('.') + 1);
    switch (e) { case "html": return "text/html"; case "js": return "text/javascript"; case "css": return "text/css"; case "mp3": return "audio/mpeg"; case "png": return "image/png"; case "woff2": return "font/woff2"; default: return "application/json"; }
  }

  /** Trece pe versiunea descărcată. */
  synchronized void aplica() { if (nouGata != null) { activ = nouGata; nouGata = null; } }
  void actualizeaza(Runnable gata) {
    Thread t = new Thread(() -> {
      try {
        JSONObject nou = new JSONObject(new String(ia("versiune.json?t=" + System.currentTimeMillis()), StandardCharsets.UTF_8));
        if (nou.getString("v").equals(activ.optString("v"))) return;
        JSONObject f = nou.getJSONObject("fisiere"), vechi = inclus.optJSONObject("fisiere");
        Set<String> tin = new HashSet<>();
        for (Iterator<String> i = f.keys(); i.hasNext(); ) {
          String n = i.next(), s = f.getString(n);
          if (!s.matches("[0-9a-f]{20}")) return;
          if (vechi != null && s.equals(vechi.optString(n))) continue;
          tin.add(s);
          File x = new File(dir, s);
          if (x.isFile()) continue;
          byte[] b = ia(n + "?v=" + s);
          if (!semnatura(b).startsWith(s)) return; // site-ul e în mijlocul unei schimbări; mai încercăm data viitoare
          File tmp = new File(dir, "tmp");
          try (FileOutputStream o = new FileOutputStream(tmp)) { o.write(b); }
          if (!tmp.renameTo(x)) return;
        }
        nou.put("app", app);
        File tmp = new File(dir, "activ.tmp");
        try (FileOutputStream o = new FileOutputStream(tmp)) { o.write(nou.toString().getBytes(StandardCharsets.UTF_8)); }
        tmp.renameTo(new File(dir, "activ.json"));
        synchronized (this) { nouGata = nou; }
        // Fișierele versiunii care rulează acum rămân până la următoarea schimbare
        JSONObject fa = activ.optJSONObject("fisiere");
        if (fa != null) for (Iterator<String> i = fa.keys(); i.hasNext(); ) tin.add(fa.optString(i.next()));
        File[] L = dir.listFiles();
        if (L != null) for (File x : L) if (x.getName().length() == 20 && !tin.contains(x.getName())) x.delete();
        gata.run();
      } catch (Exception e) { /* fără internet: rămâne versiunea din telefon */ }
    });
    t.setPriority(Thread.MIN_PRIORITY);
    t.start();
  }
  private static byte[] ia(String n) throws IOException {
    HttpURLConnection h = (HttpURLConnection) new URL(Joc.SITE + n).openConnection();
    h.setConnectTimeout(8000); h.setReadTimeout(20000);
    try { if (h.getResponseCode() != 200) throw new IOException("" + h.getResponseCode()); return octeti(h.getInputStream()); } finally { h.disconnect(); }
  }
  private static String semnatura(byte[] b) throws Exception { StringBuilder s = new StringBuilder(); for (byte x : MessageDigest.getInstance("SHA-256").digest(b)) s.append(String.format("%02x", x)); return s.toString(); }
  private static String text(InputStream in) throws IOException { return new String(octeti(in), StandardCharsets.UTF_8); }
  private static byte[] octeti(InputStream in) throws IOException { try (InputStream i = in) { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[16384]; for (int n; (n = i.read(b)) > 0; ) o.write(b, 0, n); return o.toByteArray(); } }
}
