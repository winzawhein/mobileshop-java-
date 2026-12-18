package com.phoneyone.shop;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ContentValues;
import android.content.Intent;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Collections;
import java.util.Iterator;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.PBEKeySpec;
import javax.net.ssl.HttpsURLConnection;

public final class MainActivity extends Activity {
    private static final String BASE = "https://appassets.androidplatform.net/assets/";
    private static final int PICK_IMAGE = 61, CAPTURE_IMAGE = 62, WRITE_FILE = 63, READ_BACKUP = 64;
    private static final int MAX_BACKUP = 48 * 1024 * 1024;
    private static final String KEY_ALIAS = "shop-device-session";
    private final ExecutorService background = Executors.newSingleThreadExecutor();
    private WebView web;
    private SharedPreferences settings;
    private SQLiteDatabase local;
    private ValueCallback<Uri[]> photoCallback;
    private Uri cameraUri;
    private File cameraFile;
    private String pickerRequest;
    private byte[] pendingExport;
    private boolean unlocked;

    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);
        settings = getSharedPreferences("shop-settings", MODE_PRIVATE);
        local = openOrCreateDatabase("shop-data.sqlite", MODE_PRIVATE, null);
        local.execSQL("CREATE TABLE IF NOT EXISTS state_chunks (id INTEGER PRIMARY KEY, value TEXT NOT NULL)");
        local.execSQL("CREATE TABLE IF NOT EXISTS photos (id TEXT PRIMARY KEY, value TEXT NOT NULL)");
        File cameraDir = new File(getCacheDir(), "camera");
        File[] abandoned = cameraDir.listFiles();
        if (abandoned != null) for (File f : abandoned) f.delete();
        unlocked = !settings.contains("pin_hash");
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setAllowContentAccess(true);
        web.getSettings().setDomStorageEnabled(false);
        web.getSettings().setDefaultTextEncodingName("UTF-8");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                String url = request.getUrl().toString();
                if ("content".equals(request.getUrl().getScheme())) return super.shouldInterceptRequest(view, request);
                if (url.startsWith(BASE)) {
                    String name = url.substring(BASE.length());
                    boolean brandImage = "fast-fix-brand.png".equals(name);
                    String mime = brandImage ? "image/png" : "index.html".equals(name) ? "text/html" : "application/javascript";
                    if (brandImage || "index.html".equals(name) || "domain.js".equals(name) || "app.js".equals(name)) {
                        try { return new WebResourceResponse(mime, brandImage ? null : "UTF-8", getAssets().open(name)); }
                        catch (Exception ignored) { }
                    }
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                    Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !request.getUrl().toString().equals(BASE + "index.html");
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams parameters) {
                if (photoCallback != null) photoCallback.onReceiveValue(null);
                photoCallback = callback;
                if (parameters.isCaptureEnabled() && openCamera()) return true;
                try {
                    Intent image = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*");
                    startActivityForResult(image, PICK_IMAGE);
                } catch (ActivityNotFoundException exception) {
                    photoCallback.onReceiveValue(null);
                    photoCallback = null;
                }
                return true;
            }
        });
        web.addJavascriptInterface(new Bridge(), "ShopBridge");
        setContentView(web);
        web.loadUrl(BASE + "index.html");
    }

    private boolean openCamera() {
        try {
            File directory = new File(getCacheDir(), "camera");
            if (!directory.exists() && !directory.mkdirs()) return false;
            File previous = cameraFile;
            cameraFile = File.createTempFile("proof-", ".jpg", directory);
            if (previous != null) previous.delete();
            cameraUri = Uri.parse("content://" + getPackageName() + ".camera/" + cameraFile.getName());
            Intent camera = new Intent(MediaStore.ACTION_IMAGE_CAPTURE)
                .putExtra(MediaStore.EXTRA_OUTPUT, cameraUri)
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
            camera.setClipData(android.content.ClipData.newRawUri("ဓာတ်ပုံ", cameraUri));
            startActivityForResult(camera, CAPTURE_IMAGE);
            return true;
        } catch (Exception ignored) { return false; }
    }

    @Override protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        Uri uri = data == null ? null : data.getData();
        if (code == PICK_IMAGE || code == CAPTURE_IMAGE) {
            if (code == CAPTURE_IMAGE) {
                revokeUriPermission(cameraUri, Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
                uri = result == RESULT_OK && cameraFile != null && cameraFile.length() > 0 ? cameraUri : null;
            }
            if (photoCallback != null) photoCallback.onReceiveValue(result == RESULT_OK && uri != null ? new Uri[]{uri} : null);
            photoCallback = null;
        } else if (code == WRITE_FILE || code == READ_BACKUP) {
            String request = pickerRequest;
            byte[] bytes = pendingExport;
            pickerRequest = null;
            pendingExport = null;
            if (request == null) return;
            if (result != RESULT_OK || uri == null) { reply(request, true, JSONObject.NULL); return; }
            final Uri selected = uri;
            background.execute(() -> {
                try {
                    if (code == WRITE_FILE) {
                        try (OutputStream stream = getContentResolver().openOutputStream(selected, "wt")) { stream.write(bytes); }
                        reply(request, true, true);
                    } else {
                        try (InputStream stream = getContentResolver().openInputStream(selected)) {
                            reply(request, true, new String(readLimited(stream, MAX_BACKUP), StandardCharsets.UTF_8));
                        }
                    }
                } catch (Exception e) { reply(request, false, "file"); }
            });
        }
    }

    private void reply(String id, boolean okay, Object value) {
        try {
            JSONObject payload = new JSONObject().put("ok", okay).put("value", value == null ? JSONObject.NULL : value);
            String encoded = JSONObject.quote(payload.toString()).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029");
            runOnUiThread(() -> web.evaluateJavascript("window.shopReply(" + JSONObject.quote(id) + "," + encoded + ")", null));
        } catch (Exception ignored) {}
    }

    private final class Bridge {
        @JavascriptInterface public void run(String id, String operation, String json) {
            background.execute(() -> {
                try {
                    JSONObject input = new JSONObject(json);
                    switch (operation) {
                        case "boot":
                            reply(id, true, new JSONObject().put("managed",true).put("pin", settings.contains("pin_hash"))
                                .put("local", settings.getBoolean("local_store", false)).put("mode", settings.getString("mode", "")));
                            break;
                        case "unlock": reply(id, true, unlock(input.getString("pin"))); break;
                        case "setPin":
                            requireUnlocked(); setPin(input.getString("pin"), input.optString("old"), input.optBoolean("create"));
                            reply(id, true, true); break;
                        case "lock": unlocked = !settings.contains("pin_hash"); reply(id, true, true); break;
                        case "load": requireLocal(); reply(id, true, load()); break;
                        case "save": requireLocal(); save(input.getJSONObject("state"), input.optJSONObject("photos"), input.optBoolean("restore")); reply(id, true, true); break;
                        case "photo": requireLocal(); reply(id, true, localPhoto(input.getString("id"))); break;
                        case "backup": requireLocal(); reply(id, true, localBackup()); break;
                        case "push":
                            requireUnlocked();
                            getSharedPreferences("push",0).edit().putString("account", input.getString("account")).apply();
                            if(android.os.Build.VERSION.SDK_INT>=33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=0 && input.optBoolean("ask"))
                                runOnUiThread(()->requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},77));
                            com.google.firebase.messaging.FirebaseMessaging.getInstance().getToken().addOnCompleteListener(task->{
                                if(task.isSuccessful())reply(id,true,task.getResult());else reply(id,false,"network");
                            });
                            break;
                        case "openMessage":
                            requireUnlocked();
                            String msg=getIntent().getStringExtra("inbox");
                            getIntent().removeExtra("inbox");
                            reply(id,true,msg);
                            break;
                        case "update":
                            requireUnlocked();
                            String url=input.getString("url");
                            if(!url.startsWith("https://github.com/winzawhein/mobileshop-java-/releases/download/"))throw new IllegalArgumentException();
                            android.app.DownloadManager dm=getSystemService(android.app.DownloadManager.class);
                            long job=dm.enqueue(new android.app.DownloadManager.Request(Uri.parse(url)).setTitle("FAST FIX").setNotificationVisibility(1).setDestinationInExternalFilesDir(MainActivity.this,"updates","shop-"+System.currentTimeMillis()+".apk"));
                            reply(id,true,job);break;
                        case "progress":
                            requireUnlocked();
                            android.app.DownloadManager downloads=getSystemService(android.app.DownloadManager.class);
                            long jobId=input.getLong("job");
                            try(android.database.Cursor c=downloads.query(new android.app.DownloadManager.Query().setFilterById(jobId))){
                                if(!c.moveToFirst())throw new IllegalStateException();
                                int status=c.getInt(c.getColumnIndexOrThrow("status"));
                                if(status==16)throw new IllegalStateException();
                                if(status==8){
                                    Intent view=new Intent(Intent.ACTION_VIEW).setDataAndType(downloads.getUriForDownloadedFile(jobId),"application/vnd.android.package-archive").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                                    startActivity(view);reply(id,true,100);
                                }else{
                                    long size=c.getLong(c.getColumnIndexOrThrow("total_size"));
                                    reply(id,true,size<=0?0:Math.min(99,c.getLong(c.getColumnIndexOrThrow("bytes_so_far"))*100/size));
                                }
                            }break;
                        case "network": requireUnlocked(); reply(id, true, network(input)); break;
                        case "storeSession":
                            requireUnlocked(); storeSession(input.getJSONObject("session")); reply(id, true, true); break;
                        case "session": requireUnlocked(); reply(id, true, readSession()); break;
                        case "setMode":
                            requireUnlocked();
                            if (!"cloud".equals(input.getString("mode"))) requireLocal();
                            settings.edit().putString("mode", input.getString("mode")).commit();
                            reply(id, true, true); break;
                        case "signout":
                            requireUnlocked();
                            getSharedPreferences("push",0).edit().clear().apply();
                            getSystemService(android.app.NotificationManager.class).cancelAll();
                            requireUnlocked(); settings.edit().remove("remote_session").remove("mode").commit(); reply(id, true, true); break;
                        case "export":
                            requireUnlocked(); exportFile(id, input); break;
                        case "import":
                            requireLocal(); chooseFile(id, false, "application/json", null, null); break;
                        case "print":
                            requireUnlocked();
                            runOnUiThread(() -> {
                                PrintManager printer = (PrintManager)getSystemService(PRINT_SERVICE);
                                printer.print("ဖောက်သည်ဘောက်ချာ", web.createPrintDocumentAdapter("ဖောက်သည်ဘောက်ချာ"), null);
                                reply(id, true, true);
                            }); break;
                        default: reply(id, false, "request");
                    }
                } catch (SecurityException ex) { reply(id, false, "locked"); }
                  catch (IllegalArgumentException ex) { reply(id, false, "invalid"); }
                  catch (Exception ex) { reply(id, false, "operation"); }
            });
        }
    }

    private void requireUnlocked() {
        if (!unlocked) throw new SecurityException();
    }
    private void requireLocal() {
        requireUnlocked();
        if (!settings.getBoolean("local_store", false)) throw new SecurityException();
    }
    private static byte[] salt() {
        byte[] salt = new byte[24];
        new SecureRandom().nextBytes(salt);
        return salt;
    }
    private static byte[] pinHash(String pin, byte[] salt) throws Exception {
        PBEKeySpec spec = new PBEKeySpec(pin.toCharArray(), salt, 150000, 256);
        try { return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).getEncoded(); }
        finally { spec.clearPassword(); }
    }
    private boolean unlock(String pin) throws Exception {
        if (!settings.contains("pin_hash")) return unlocked = true;
        if (!pin.matches("[0-9]{6,10}")) return false;
        long wait = settings.getLong("retry_after", 0);
        if (System.currentTimeMillis() < wait) return false;
        byte[] expected = Base64.decode(settings.getString("pin_hash", ""), Base64.NO_WRAP);
        byte[] actual = pinHash(pin, Base64.decode(settings.getString("pin_salt", ""), Base64.NO_WRAP));
        if (!MessageDigest.isEqual(expected, actual)) {
            int attempts = settings.getInt("pin_errors", 0) + 1;
            settings.edit().putInt("pin_errors", attempts).putLong("retry_after", attempts >= 5 ? System.currentTimeMillis() + 30000 : 0).commit();
            return false;
        }
        settings.edit().remove("pin_errors").remove("retry_after").commit();
        return unlocked = true;
    }
    private void setPin(String pin, String old, boolean create) throws Exception {
        if (!pin.matches("[0-9]{6,10}") || (settings.contains("pin_hash") && !unlock(old))) throw new IllegalArgumentException();
        byte[] salt = salt();
        SharedPreferences.Editor edit = settings.edit()
            .putString("pin_salt", Base64.encodeToString(salt, Base64.NO_WRAP))
            .putString("pin_hash", Base64.encodeToString(pinHash(pin, salt), Base64.NO_WRAP));
        if (create) edit.putBoolean("local_store", true).putString("mode", "local");
        if (!edit.commit()) throw new IllegalStateException();
        unlocked = true;
    }

    private Object load() throws Exception {
        StringBuilder payload = new StringBuilder();
        try (Cursor cursor = local.rawQuery("SELECT value FROM state_chunks ORDER BY id", null)) {
            while (cursor.moveToNext()) payload.append(cursor.getString(0));
        }
        return payload.length() == 0 ? JSONObject.NULL : new JSONObject(payload.toString());
    }
    private Object localPhoto(String id) {
        try (Cursor cursor = local.rawQuery("SELECT value FROM photos WHERE id = ?", new String[]{id})) {
            return cursor.moveToFirst() ? cursor.getString(0) : JSONObject.NULL;
        }
    }
    private JSONObject localBackup() throws Exception {
        JSONObject photos = new JSONObject();
        int total = 0;
        try (Cursor cursor = local.rawQuery("SELECT id, value FROM photos", null)) {
            while (cursor.moveToNext()) {
                String value = cursor.getString(1);
                total += value.length();
                if (total > MAX_BACKUP) throw new IllegalArgumentException();
                photos.put(cursor.getString(0),value);
            }
        }
        return new JSONObject().put("format", "phone-shop-v1").put("state", load()).put("photos", photos);
    }
    private void save(JSONObject state, JSONObject photos, boolean restore) throws Exception {
        String payload = state.toString();
        if (payload.length() > MAX_BACKUP) throw new IllegalArgumentException();
        local.beginTransaction();
        try {
            local.delete("state_chunks", null, null);
            if (restore) local.delete("photos", null, null);
            int position=0, index=0;
            while (position<payload.length()) {
                int end=Math.min(position+100000,payload.length());
                if (end<payload.length()&&Character.isHighSurrogate(payload.charAt(end-1))) end--;
                ContentValues values = new ContentValues();
                values.put("id",index++);
                values.put("value",payload.substring(position,end));
                local.insertOrThrow("state_chunks",null,values);
                position=end;
            }
            if (photos != null) {
                Iterator<String> names=photos.keys();
                while (names.hasNext()) {
                    String id=names.next(), value=photos.getString(id);
                    if (!id.matches("[a-z0-9-]{10,80}") || value.length()>420000 || !value.startsWith("data:image/jpeg;base64,")) throw new IllegalArgumentException();
                    ContentValues values=new ContentValues();
                    values.put("id",id);
                    values.put("value",value);
                    local.insertOrThrow("photos",null,values);
                }
            }
            local.setTransactionSuccessful();
        } finally {local.endTransaction();}
    }
    private SecretKey key() throws Exception {
        KeyStore store = KeyStore.getInstance("AndroidKeyStore");
        store.load(null);
        if (store.containsAlias(KEY_ALIAS)) return (SecretKey)store.getKey(KEY_ALIAS, null);
        KeyGenerator generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore");
        generator.init(new KeyGenParameterSpec.Builder(KEY_ALIAS, KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).setKeySize(256).build());
        return generator.generateKey();
    }
    private void storeSession(JSONObject session) throws Exception {
        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.ENCRYPT_MODE, key());
        String secret = Base64.encodeToString(cipher.getIV(), Base64.NO_WRAP) + "." +
            Base64.encodeToString(cipher.doFinal(session.toString().getBytes(StandardCharsets.UTF_8)), Base64.NO_WRAP);
        if (!settings.edit().putString("remote_session", secret).putString("mode", "cloud").commit()) throw new IllegalStateException();
    }
    private Object readSession() throws Exception {
        String secret = settings.getString("remote_session", "");
        if (secret.isEmpty()) return JSONObject.NULL;
        String[] parts = secret.split("\\.", 2);
        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.DECRYPT_MODE, key(), new GCMParameterSpec(128, Base64.decode(parts[0], Base64.NO_WRAP)));
        return new JSONObject(new String(cipher.doFinal(Base64.decode(parts[1], Base64.NO_WRAP)), StandardCharsets.UTF_8));
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        web.evaluateJavascript("window.openShopMessage?.()",null);
    }
    private JSONObject network(JSONObject request) throws Exception {
        URL base = new URL(request.getString("base"));
        String route = request.getString("path");
        if (!"https".equals(base.getProtocol()) || base.getUserInfo() != null || base.getRef() != null || base.getQuery() != null
            || !route.matches("/api/[a-zA-Z0-9_?&=./-]+") || route.contains("..")) throw new IllegalArgumentException();
        String endpoint = base.toString().replaceAll("/+$", "") + route;
        okhttp3.Request.Builder builder = new okhttp3.Request.Builder().url(endpoint).header("Accept","application/json");
        String install=settings.getString("install",null);
        if(install==null){install=java.util.UUID.randomUUID().toString();settings.edit().putString("install",install).commit();}
        builder.header("X-Install",install).header("X-Version",String.valueOf(getPackageManager().getPackageInfo(getPackageName(),0).versionCode));
        String token=request.optString("token");
        if(!token.isEmpty())builder.header("Authorization","Bearer "+token);
        if(request.has("body"))builder.post(okhttp3.RequestBody.create(request.getJSONObject("body").toString(),
                okhttp3.MediaType.get("application/json; charset=utf-8")));
        try(okhttp3.Response response=HTTP.newCall(builder.build()).execute()){
            byte[] bytes=readLimited(response.body().byteStream(),MAX_BACKUP);
            JSONObject json=bytes.length==0?new JSONObject():new JSONObject(new String(bytes,StandardCharsets.UTF_8));
            return new JSONObject().put("status",response.code()).put("body",json);
        }
    }

    private static final okhttp3.OkHttpClient HTTP=new okhttp3.OkHttpClient.Builder()
        .followRedirects(false).retryOnConnectionFailure(false)
        .readTimeout(25,java.util.concurrent.TimeUnit.SECONDS)
        .dns(MainActivity::lookupShop).build();

    // Only resolve the public API hostname. TLS still verifies the original hostname.
    private static java.util.List<java.net.InetAddress> lookupShop(String host) throws java.net.UnknownHostException {
        try { return okhttp3.Dns.SYSTEM.lookup(host); }
        catch(java.net.UnknownHostException original){
            if(!host.equals("tzmmqezyghnigtvvyykw.supabase.co"))throw original;
            try {
                HttpsURLConnection dns=(HttpsURLConnection)new URL("https://1.1.1.1/dns-query?name="+host+"&type=A").openConnection();
                dns.setConnectTimeout(5000);
                dns.setReadTimeout(5000);
                dns.setInstanceFollowRedirects(false);
                dns.setRequestProperty("Accept","application/dns-json");
                try(InputStream in=dns.getInputStream()){
                    JSONObject json=new JSONObject(new String(readLimited(in,16384),StandardCharsets.UTF_8));
                    org.json.JSONArray records=json.getJSONArray("Answer");
                    java.util.List<java.net.InetAddress> results=new java.util.ArrayList<>();
                    for(int i=0;i<records.length();i++){
                        JSONObject record=records.getJSONObject(i);
                        String ip=record.getString("data");
                        if(record.getInt("type")==1&&android.util.Patterns.IP_ADDRESS.matcher(ip).matches())
                            results.add(java.net.InetAddress.getByName(ip));
                    }
                    if(!results.isEmpty())return results;
                }finally{dns.disconnect();}
            }catch(Exception ignored){}
            throw original;
        }
    }

    private static byte[] readLimited(InputStream stream, int max) throws Exception {
        ByteArrayOutputStream output = new ByteArrayOutputStream();
        byte[] buffer = new byte[8192];
        int length, total = 0;
        while ((length = stream.read(buffer)) != -1) {
            total += length;
            if (total > max) throw new IllegalArgumentException();
            output.write(buffer, 0, length);
        }
        return output.toByteArray();
    }
    private void exportFile(String id, JSONObject input) throws Exception {
        String format = input.getString("format");
        String mime = "csv".equals(format) ? "text/csv" : "png".equals(format) ? "image/png" : "application/json";
        String name = input.getString("name");
        if (!name.matches("[a-zA-Z0-9_.-]{1,90}")) throw new IllegalArgumentException();
        String value = input.getString("content");
        byte[] bytes = "png".equals(format) ? Base64.decode(value, Base64.DEFAULT) : value.getBytes(StandardCharsets.UTF_8);
        if (bytes.length > MAX_BACKUP) throw new IllegalArgumentException();
        chooseFile(id, true, mime, name, bytes);
    }
    private void chooseFile(String id, boolean write, String mime, String name, byte[] bytes) {
        runOnUiThread(() -> {
            if (pickerRequest != null) { reply(id, false, "operation"); return; }
            pickerRequest = id;
            pendingExport = bytes;
            Intent intent = new Intent(write ? Intent.ACTION_CREATE_DOCUMENT : Intent.ACTION_OPEN_DOCUMENT)
                .addCategory(Intent.CATEGORY_OPENABLE).setType(mime);
            if (write) intent.putExtra(Intent.EXTRA_TITLE, name);
            try { startActivityForResult(intent, write ? WRITE_FILE : READ_BACKUP); }
            catch (ActivityNotFoundException e) { pickerRequest = null; pendingExport = null; reply(id, false, "file"); }
        });
    }
    @Override public void onBackPressed() {
        web.evaluateJavascript("window.shopBack ? window.shopBack() : false", result -> {
            if ("false".equals(result)) super.onBackPressed();
        });
    }
}
