package ro.kidstrivia.app;

import android.content.Context;
import android.net.wifi.WifiManager;
import android.webkit.JavascriptInterface;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.*;

/**
 * Camera fără internet, între telefoane aflate pe același Wi-Fi sau pe hotspotul unuia dintre ele.
 * Gazda ascultă pe TCP și răspunde la întrebarea „cine are codul?” trimisă prin UDP. Mesajele sunt JSON, câte unul pe rând.
 */
public class Lan {
  interface Spre { void joc(String ce, String x); }
  private static final int PORT = 47812, MAX = 200000;
  private final Context ctx;
  private final Spre spre;
  private Sesiune ses;

  private final Runnable versiune;

  Lan(Context c, Spre s, Runnable versiune) { ctx = c.getApplicationContext(); spre = s; this.versiune = versiune; }

  /** Jocul cere să treacă pe versiunea nouă, deja descărcată. */
  @JavascriptInterface public void aplica() { versiune.run(); }

  @JavascriptInterface public synchronized void gazda(String cod) { inchide(); if (cod.matches("\\d{6}")) { ses = new Sesiune(); ses.gazda(cod); } }
  @JavascriptInterface public synchronized void intra(String cod) { inchide(); if (cod.matches("\\d{6}")) { ses = new Sesiune(); ses.intra(cod); } }
  @JavascriptInterface public synchronized void trimite(String m) { if (ses != null) ses.trimite(m); }
  @JavascriptInterface public synchronized void inchide() { if (ses != null) { ses.stop(); ses = null; } }

  private class Sesiune {
    volatile boolean viu = true;
    final List<Closeable> deInchis = new CopyOnWriteArrayList<>();
    final List<Socket> prieteni = new CopyOnWriteArrayList<>();
    final ExecutorService scrie = Executors.newSingleThreadExecutor();
    WifiManager.MulticastLock zavor;

    void spune(String ce, String x) { if (viu) spre.joc(ce, x); }
    void stop() {
      viu = false;
      // Ultimul mesaj („am plecat”) mai are timp să ajungă
      scrie.execute(() -> { for (Closeable x : deInchis) try { x.close(); } catch (IOException e) { /* deja închis */ } });
      scrie.shutdown();
      try { if (zavor != null && zavor.isHeld()) zavor.release(); } catch (RuntimeException e) { /* deja eliberat */ }
    }
    void asculta() {
      WifiManager w = (WifiManager) ctx.getSystemService(Context.WIFI_SERVICE);
      if (w != null) { zavor = w.createMulticastLock("kidstrivia"); zavor.setReferenceCounted(false); zavor.acquire(); }
    }
    void gazda(String cod) {
      new Thread(() -> {
        try {
          asculta();
          ServerSocket srv = new ServerSocket(0);
          deInchis.add(srv);
          DatagramSocket u = new DatagramSocket(null);
          deInchis.add(u::close);
          u.setReuseAddress(true);
          u.bind(new InetSocketAddress(PORT));
          byte[] intreb = ("KT?" + cod).getBytes(StandardCharsets.UTF_8), rasp = ("KT!" + cod + ":" + srv.getLocalPort()).getBytes(StandardCharsets.UTF_8);
          new Thread(() -> {
            byte[] b = new byte[64];
            while (viu) try {
              DatagramPacket p = new DatagramPacket(b, b.length);
              u.receive(p);
              if (Arrays.equals(Arrays.copyOf(p.getData(), p.getLength()), intreb)) u.send(new DatagramPacket(rasp, rasp.length, p.getSocketAddress()));
            } catch (IOException e) { if (!viu || u.isClosed()) return; }
          }).start();
          spune("gata", "");
          while (viu) {
            Socket s = srv.accept();
            if (prieteni.size() >= 11) { s.close(); continue; }
            leaga(s);
          }
        } catch (IOException e) { spune("eroare", "gazda"); }
      }).start();
    }
    void intra(String cod) {
      new Thread(() -> {
        try (DatagramSocket u = new DatagramSocket()) {
          asculta();
          u.setBroadcast(true);
          u.setSoTimeout(350);
          byte[] b = ("KT?" + cod).getBytes(StandardCharsets.UTF_8), r = new byte[64];
          long pana = System.currentTimeMillis() + 5000;
          while (viu && System.currentTimeMillis() < pana) {
            for (InetAddress a : tinte()) try { u.send(new DatagramPacket(b, b.length, a, PORT)); } catch (IOException e) { /* rețeaua asta nu merge, încercăm alta */ }
            try {
              DatagramPacket p = new DatagramPacket(r, r.length);
              u.receive(p);
              String t = new String(p.getData(), 0, p.getLength(), StandardCharsets.UTF_8);
              if (!t.matches("KT!" + cod + ":\\d{1,5}")) continue;
              Socket s = new Socket();
              s.connect(new InetSocketAddress(p.getAddress(), Integer.parseInt(t.substring(10))), 3000);
              leaga(s);
              spune("gata", "");
              return;
            } catch (SocketTimeoutException e) { /* mai întrebăm o dată */ }
          }
          spune("eroare", "gol");
        } catch (IOException e) { spune("eroare", "retea"); }
      }).start();
    }
    void leaga(Socket s) throws IOException {
      s.setTcpNoDelay(true);
      s.setKeepAlive(true);
      deInchis.add(s);
      prieteni.add(s);
      BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8));
      new Thread(() -> {
        try { for (String l; viu && (l = linie(in)) != null; ) if (!l.isEmpty()) spune("mesaj", l); } catch (IOException e) { /* a plecat */ }
        prieteni.remove(s);
        try { s.close(); } catch (IOException e) { /* deja închis */ }
      }).start();
    }
    String linie(BufferedReader in) throws IOException {
      StringBuilder s = new StringBuilder();
      for (int c; (c = in.read()) >= 0; ) { if (c == '\n') return s.toString(); s.append((char) c); if (s.length() > MAX) return null; }
      return null;
    }
    void trimite(String m) {
      byte[] b = (m.replace("\n", " ") + "\n").getBytes(StandardCharsets.UTF_8);
      if (!scrie.isShutdown()) scrie.execute(() -> { for (Socket s : prieteni) try { s.getOutputStream().write(b); } catch (IOException e) { prieteni.remove(s); } });
    }
  }
  private static List<InetAddress> tinte() throws IOException {
    List<InetAddress> L = new ArrayList<>();
    L.add(InetAddress.getByName("255.255.255.255"));
    for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces())) {
      if (!n.isUp() || n.isLoopback()) continue;
      for (InterfaceAddress a : n.getInterfaceAddresses()) {
        if (a.getBroadcast() == null) continue;
        L.add(a.getBroadcast());
        byte[] g = a.getAddress().getAddress(); // telefonul cu hotspotul este, de obicei, primul din rețea
        if (g.length == 4) { g[3] = 1; L.add(InetAddress.getByAddress(g)); }
      }
    }
    return L;
  }
}
