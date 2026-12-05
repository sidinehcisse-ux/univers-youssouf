package fr.cisse.universyoussouf;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.content.pm.ResolveInfo;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.ByteArrayOutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.Iterator;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * L'univers de Youssouf : l'appli tourne entièrement dans la tablette (hors ligne).
 * - Les fichiers de l'appli sont dans app/src/main/assets/www
 * - La voix utilise le moteur de synthèse vocale de la tablette (voix Google)
 * - Le mode enfant épingle l'appli (l'enfant ne peut pas en sortir)
 */
public class MainActivity extends Activity {

    private static final String START_URL = "https://appassets.androidplatform.net/assets/www/index.html";
    private static final int REQ_FILE = 11;
    private static final int REQ_MIC = 12;

    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private ValueCallback<Uri[]> fileCallback;
    private PermissionRequest pendingPermission;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        setContentView(web);
        hideSystemBars();

        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setTextZoom(100);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                WebResourceResponse upd = fromUpdate(request.getUrl());
                if (upd != null) return upd;
                return loader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                // les liens vers l'extérieur ne s'ouvrent pas (sécurité enfant)
                return !"appassets.androidplatform.net".equals(u.getHost());
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(() -> {
                    if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                        request.grant(request.getResources());
                    } else {
                        pendingPermission = request;
                        requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
                    }
                });
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                try {
                    Intent i = params.createIntent();
                    if (params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) {
                        i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                    }
                    startActivityForResult(Intent.createChooser(i, "Choisir"), REQ_FILE);
                    return true;
                } catch (Exception e) {
                    fileCallback = null;
                    return false;
                }
            }
        });

        web.addJavascriptInterface(new TtsBridge(), "AndroidTTS");
        web.addJavascriptInterface(new AppBridge(), "AndroidApp");

        tts = new TextToSpeech(this, status -> {
            ttsReady = (status == TextToSpeech.SUCCESS);
            if (ttsReady) {
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) { }
                    @Override public void onDone(String id) { done(id); }
                    @Override public void onError(String id) { done(id); }
                    @Override public void onStop(String id, boolean interrupted) { }
                });
            }
        });

        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl(START_URL);
        new Thread(this::checkUpdate).start();
    }

    /* ===== Mises à jour automatiques depuis GitHub (même origine : les progrès et les voix enregistrées sont gardés) ===== */
    private static final String UPD_BASE = "https://raw.githubusercontent.com/sidinehcisse-ux/univers-youssouf/main/";

    private WebResourceResponse fromUpdate(Uri u) {
        try {
            if (!"appassets.androidplatform.net".equals(u.getHost())) return null;
            String path = u.getPath();
            if (path == null || !path.startsWith("/assets/www/")) return null;
            String rel = path.substring("/assets/www/".length());
            if (rel.isEmpty() || rel.contains("..")) return null;
            File f = new File(getFilesDir(), "www/" + rel);
            if (!f.isFile() || !new File(getFilesDir(), "www/version.json").isFile()) return null;
            return new WebResourceResponse(mime(rel), null, new FileInputStream(f));
        } catch (Exception e) { return null; }
    }

    private static String mime(String n) {
        n = n.toLowerCase(Locale.ROOT);
        if (n.endsWith(".html")) return "text/html";
        if (n.endsWith(".js")) return "application/javascript";
        if (n.endsWith(".json") || n.endsWith(".webmanifest")) return "application/json";
        if (n.endsWith(".css")) return "text/css";
        if (n.endsWith(".png")) return "image/png";
        if (n.endsWith(".jpg") || n.endsWith(".jpeg")) return "image/jpeg";
        if (n.endsWith(".woff2")) return "font/woff2";
        if (n.endsWith(".svg")) return "image/svg+xml";
        return "application/octet-stream";
    }

    private static byte[] get(String url) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000); c.setReadTimeout(60000); c.setUseCaches(false);
        if (c.getResponseCode() != 200) throw new Exception("http " + c.getResponseCode());
        try (InputStream in = c.getInputStream()) {
            ByteArrayOutputStream bo = new ByteArrayOutputStream(); byte[] b = new byte[65536]; int n;
            while ((n = in.read(b)) > 0) bo.write(b, 0, n); return bo.toByteArray();
        } finally { c.disconnect(); }
    }

    private static String sha1(byte[] d) throws Exception {
        byte[] h = MessageDigest.getInstance("SHA-1").digest(d); StringBuilder sb = new StringBuilder();
        for (byte x : h) sb.append(String.format("%02x", x)); return sb.toString();
    }

    private JSONObject readJson(InputStream in) throws Exception {
        ByteArrayOutputStream bo = new ByteArrayOutputStream(); byte[] b = new byte[8192]; int n;
        while ((n = in.read(b)) > 0) bo.write(b, 0, n); in.close(); return new JSONObject(bo.toString("UTF-8"));
    }

    private void checkUpdate() {
        try {
            JSONObject remote = new JSONObject(new String(get(UPD_BASE + "version.json?t=" + System.currentTimeMillis()), "UTF-8"));
            File cur = new File(getFilesDir(), "www/version.json");
            JSONObject local = cur.isFile() ? readJson(new FileInputStream(cur)) : readJson(getAssets().open("www/version.json"));
            if (remote.optInt("v") <= local.optInt("v")) return;
            JSONObject rf = remote.getJSONObject("files"), lf = local.optJSONObject("files");
            File www = new File(getFilesDir(), "www"), tmp = new File(getFilesDir(), "www-tmp");
            deleteTree(tmp); tmp.mkdirs();
            Iterator<String> it = rf.keys();
            while (it.hasNext()) {
                String name = it.next(), want = rf.getString(name);
                if (name.contains("..")) continue;
                File dst = new File(tmp, name); dst.getParentFile().mkdirs();
                File have = new File(www, name);
                byte[] data = null;
                if (have.isFile() && cur.isFile() && lf != null && want.equals(lf.optString(name))) data = readAll(new FileInputStream(have));
                else if (!cur.isFile() && lf != null && want.equals(lf.optString(name))) data = readAll(getAssets().open("www/" + name));
                if (data == null) { data = get(UPD_BASE + name.replace(" ", "%20") + "?v=" + want); if (!want.equals(sha1(data))) throw new Exception("sha " + name); }
                try (FileOutputStream o = new FileOutputStream(dst)) { o.write(data); }
            }
            try (FileOutputStream o = new FileOutputStream(new File(tmp, "version.json"))) { o.write(remote.toString().getBytes("UTF-8")); }
            File old = new File(getFilesDir(), "www-old"); deleteTree(old);
            if (www.exists()) www.renameTo(old);
            if (!tmp.renameTo(www)) { old.renameTo(www); return; }
            deleteTree(old);
            runOnUiThread(() -> web.evaluateJavascript("window.__updateReady&&window.__updateReady()", null));
        } catch (Exception e) { /* pas d'internet ou pas de nouvelle version : on garde la version actuelle */ }
    }

    private static byte[] readAll(InputStream in) throws Exception {
        ByteArrayOutputStream bo = new ByteArrayOutputStream(); byte[] b = new byte[65536]; int n;
        while ((n = in.read(b)) > 0) bo.write(b, 0, n); in.close(); return bo.toByteArray();
    }

    private static void deleteTree(File f) {
        if (f == null || !f.exists()) return;
        File[] k = f.listFiles(); if (k != null) for (File x : k) deleteTree(x);
        f.delete();
    }

    private void done(final String id) {
        runOnUiThread(() -> web.evaluateJavascript("window.__ttsDone&&window.__ttsDone('" + id.replace("'", "") + "')", null));
    }

    /** Choisit la voix la plus naturelle (haute qualité) pour une langue. */
    private Voice bestVoice(Locale loc, String wanted) {
        if (tts.getVoices() == null) return null;
        Voice best = null;
        int bestScore = -1;
        for (Voice v : tts.getVoices()) {
            if (v.getLocale() == null || !v.getLocale().getLanguage().equals(loc.getLanguage())) continue;
            if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
            if (wanted != null && !wanted.isEmpty() && v.getName().equals(wanted)) return v;
            int score = v.getQuality();
            if (loc.getCountry().length() > 0 && loc.getCountry().equals(v.getLocale().getCountry())) score += 50;
            if (v.isNetworkConnectionRequired()) score -= 20; // on préfère les voix qui marchent sans internet
            if (score > bestScore) { bestScore = score; best = v; }
        }
        return best;
    }

    private static Locale toLocale(String tag) {
        if (tag == null || tag.isEmpty()) return Locale.FRANCE;
        return Locale.forLanguageTag(tag);
    }

    class TtsBridge {
        @JavascriptInterface
        public void speak(String id, String text, String lang, float rate, float pitch, String voiceName) {
            if (!ttsReady) { done(id); return; }
            Locale loc = toLocale(lang);
            Voice v = bestVoice(loc, voiceName);
            if (v != null) tts.setVoice(v); else tts.setLanguage(loc);
            tts.setSpeechRate(Math.max(0.5f, Math.min(1.6f, rate)));
            tts.setPitch(Math.max(0.7f, Math.min(1.4f, pitch)));
            Bundle p = new Bundle();
            p.putString(TextToSpeech.Engine.KEY_PARAM_UTTERANCE_ID, id);
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, p, id);
        }

        @JavascriptInterface
        public void stop() {
            if (ttsReady) tts.stop();
        }

        @JavascriptInterface
        public boolean hasLang(String lang) {
            if (!ttsReady) return false;
            int r = tts.isLanguageAvailable(toLocale(lang));
            return r >= TextToSpeech.LANG_AVAILABLE;
        }

        @JavascriptInterface
        public String voices(String lang) {
            JSONArray out = new JSONArray();
            if (!ttsReady || tts.getVoices() == null) return out.toString();
            List<Voice> list = new ArrayList<>(tts.getVoices());
            list.sort((a, b) -> b.getQuality() - a.getQuality());
            for (Voice v : list) {
                if (v.getLocale() == null || !v.getLocale().getLanguage().equals(lang)) continue;
                if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                try {
                    JSONObject o = new JSONObject();
                    String q = v.getQuality() >= Voice.QUALITY_VERY_HIGH ? " ⭐⭐ très naturelle"
                            : v.getQuality() >= Voice.QUALITY_HIGH ? " ⭐ naturelle" : "";
                    String net = v.isNetworkConnectionRequired() ? " (internet)" : "";
                    o.put("name", v.getName());
                    o.put("label", v.getLocale().getDisplayCountry(Locale.FRENCH) + " · " + v.getName() + q + net);
                    out.put(o);
                } catch (Exception ignored) { }
            }
            return out.toString();
        }
    }

    class AppBridge {
        /** Mode enfant : épingle l'appli à l'écran. */
        @JavascriptInterface
        public void lock() {
            runOnUiThread(() -> {
                try {
                    android.app.ActivityManager am = (android.app.ActivityManager) getSystemService(ACTIVITY_SERVICE);
                    if (am == null || am.getLockTaskModeState() == android.app.ActivityManager.LOCK_TASK_MODE_NONE) startLockTask();
                } catch (Exception ignored) { }
            });
        }

        @JavascriptInterface
        public void unlock() {
            runOnUiThread(() -> { try { stopLockTask(); } catch (Exception ignored) { } });
        }

        /** Ouvre le réglage Android « Appli d'écran d'accueil » (pour la choisir ou revenir à l'ancien accueil). */
        @JavascriptInterface
        public void homeSettings() {
            runOnUiThread(() -> {
                try { startActivity(new Intent(Settings.ACTION_HOME_SETTINGS)); }
                catch (Exception e) {
                    try { startActivity(new Intent(Settings.ACTION_SETTINGS)); } catch (Exception ignored) { }
                }
            });
        }

        /** Vrai si l'appli est l'écran d'accueil choisi. */
        @JavascriptInterface
        public boolean isHome() {
            Intent i = new Intent(Intent.ACTION_MAIN);
            i.addCategory(Intent.CATEGORY_HOME);
            ResolveInfo r = getPackageManager().resolveActivity(i, PackageManager.MATCH_DEFAULT_ONLY);
            return r != null && r.activityInfo != null && getPackageName().equals(r.activityInfo.packageName);
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        super.onRequestPermissionsResult(code, perms, results);
        if (code == REQ_MIC && pendingPermission != null) {
            if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) {
                pendingPermission.grant(pendingPermission.getResources());
            } else {
                pendingPermission.deny();
            }
            pendingPermission = null;
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILE && fileCallback != null) {
            Uri[] result = null;
            if (resultCode == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    int n = data.getClipData().getItemCount();
                    result = new Uri[n];
                    for (int i = 0; i < n; i++) result[i] = data.getClipData().getItemAt(i).getUri();
                } else if (data.getData() != null) {
                    result = new Uri[]{data.getData()};
                }
            }
            fileCallback.onReceiveValue(result);
            fileCallback = null;
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        // le bouton retour d'Android fait « retour » dans l'appli, sans la quitter
        web.evaluateJavascript("window.__androidBack&&window.__androidBack()", null);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    @SuppressWarnings("deprecation")
    private void hideSystemBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (ttsReady) tts.stop();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        web.destroy();
        super.onDestroy();
    }
}
