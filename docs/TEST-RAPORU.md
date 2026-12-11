# Test Raporu — Ege’yi Keşfet Demo

Tarih: **11 Aralık 2026**
Kapsam: web (55 durak + marker hizası + günlük görevler + arkadaş/hediye/Anı paylaşımı; üretim önizleme `http://localhost:4174`) + Android APK v2 (yeni; `build/egeyi-kesfet-v2.apk`) — v1 sonuçları bu raporda tarihsel kayıt olarak korunuyor
Sonuç: **Geçti** — kritik akışlarda hata yok.

> **Sürüm notu:** Web’de 55 durak ve marker sabitleme var. Yeni APK **v2 derlendi ve emülatörde doğrulandı**: `build/egeyi-kesfet-v2.apk` (6,2 MB / 6.513.255 bayt, debug imzalı, paket `tr.edu.ege.kesfet`, sürüm 1.1 (versionCode 2), minSdk 23 / targetSdk 35). `AndroidManifest`’te **CAMERA** izni var; APK, güncel web içeriğini (arkadaş seçimli anı paylaşımı dahil) içeriyor. Eski `build/egeyi-kesfet-demo.apk` v1 (27 POI, marker bug) **kullanılmamalı**; aşağıdaki v1 sonuçları tarihsel kayıttır. Build: `npm run build && npx cap sync android && cd android && ./gradlew assembleDebug`.

---

## 1. Ortam

| Bileşen | Sürüm |
|---|---|
| İşletim sistemi | Linux (x86_64) |
| Node.js | 20.20.2 |
| Vite | 7.3.8 |
| React | 19.3.1 |
| MapLibre GL JS | 6.22.0 |
| Test tarayıcısı | Chromium 1248 (Playwright/CDP) |
| Android emülatör | API 34 · Android 14 · x86_64 |
| Android WebView | Chrome 113 |
| JDK (Android derleme) | Temurin 21.0.13 |
| Gradle / AGP | 8.11.1 / 8.7.2 |
| Capacitor | 7.6.11 |
| APK | `build/egeyi-kesfet-v2.apk` · 6,2 MB (6.513.255 bayt) · debug imzalı · v1.1 (versionCode 2) · eski v1: `build/egeyi-kesfet-demo.apk` (tarihsel, kullanılmamalı) |

---

## 2. Statik kontroller

| Kontrol | Komut | Sonuç |
|---|---|---|
| TypeScript | `npm run typecheck` (`tsc --noEmit`) | ✅ 0 hata |
| Web derlemesi | `npm run build` | ✅ başarılı |
| İçerik JSON | `python3 -m json.tool` + şema kontrolü | ✅ 55 POI, 55 quiz |
| APK manifest | `aapt dump badging` | ✅ paket/izinler doğru (v2) · `AndroidManifest`’te CAMERA izni var |
| APK imzası | `apksigner verify --print-certs` | ✅ debug sertifikası (v2) |
| APK içeriği | `unzip -l` | ✅ `assets/public/index.html`, worker, SW, manifest · güncel web içeriği (arkadaş seçimli anı paylaşımı dahil) |

---

## 3. Web testleri (Playwright)

Komutlar `app/` içinde, üretim önizlemesine (`http://localhost:4174/`) karşı çalıştırıldı. Telefon testi için bilgisayarın LAN IP'si kullanılabilir (aynı Wi-Fi).

### 3.1 `qa.mjs` — ana akış

| Adım | Sonuç |
|---|---|
| Türkçe onboarding (3 adım); takma ad zorunlu (en az 2 karakter olmadan “Başla” pasif) | ✅ |
| Harita + 55 POI (17 görünür, declutter) | ✅ |
| Boş haritaya dokununca otomatik seçim yok; “Bir durağa dokun” paneli kalıyor | ✅ |
| Marker seçimi → alt kart | ✅ |
| Keşif modalı | ✅ |
| Quiz cevabı + tamamlama | ✅ |
| Sonuç: +70 XP, “İlk Adım” rozeti | ✅ |
| Koleksiyon 1/55 | ✅ |
| Anı defteri | ✅ |
| Paylaşım kartı üretimi | ✅ |
| Profil + QR | ✅ |
| Ayarlar + koyu tema | ✅ |
| Konsol hatası | **0** |

### 3.2 `qa2.mjs` — İngilizce + kalıcılık

| Adım | Sonuç |
|---|---|
| İngilizce onboarding | ✅ |
| İngilizce içerik ve arayüz | ✅ |
| Keşif sonrası +70 XP | ✅ |
| Sayfa yenileme sonrası kalıcılık | ✅ `Lv 1 · 70 XP` |
| Koleksiyon kalıcılığı | ✅ `1 / 55` |
| Yedek indirme | ✅ `egeyi-kesfet-yedek-2026-12-10.json` |
| Dil değiştirme (EN → TR) | ✅ |
| Konsol hatası | **0** |

### 3.3 `qa3.mjs` — gerçek konum

| Adım | Sonuç |
|---|---|
| Sahte GPS (38.45804, 27.228662) | ✅ |
| Kullanıcı noktası | ✅ 1 |
| Mesafe/yarıçap hesabı | ✅ |
| “Keşfet” butonu aktif | ✅ |
| Yedek indirme | ✅ |
| Paylaşım | ✅ |
| Konsol hatası | **0** |

### 3.4 `qa-markers.mjs` — marker hizası

| Ölçüm | Sonuç |
|---|---|
| Görünür marker (başlangıç zoom) | 15 (55 toplam; çakışanlar gizli) |
| En büyük sapma | **0.55 px** |
| Zoom 15 → 17 sırasında kayma | **0 px** |
| Marker’lar arası minimum mesafe | 31 px |

### 3.5 `qa5.mjs` — yedek/sıfırlama

| Adım | Sonuç |
|---|---|
| Keşif + yedek al | ✅ |
| Yedeği değiştirip yükle (500 XP) | ✅ `Lv 2 · 500 XP` |
| Sıfırla | ✅ onboarding’e döndü |
| Konsol hatası | **0** |

### 3.6 Koordinat ve alan denetimi

| Kontrol | Sonuç |
|---|---|
| OSM eşleşmesi | 55/55 |
| Zorunlu koordinat hatası | 0 |
| Su Ürünleri düzeltmesi | 757 m (eski bina → dekanlık) |
| Mühendislik düzeltmesi | 175 m |
| Kampüs poligonu | 44 noktalı konkav hull · ~3.6 km² (`src/data/campus.ts`) |
| Poligon içindeki POI | 55/55 |
| `qa-coords` uyarısı | Bilinçli kabul edildi: yalnızca teknopark ve hastane için bina katmanı uyarısı veriyor |

Detay: [`KOORDINAT-DENETIMI.md`](KOORDINAT-DENETIMI.md)

### 3.7 Üretim worker kontrolü

| Kontrol | Sonuç |
|---|---|
| `npm run build` sonrası harita | ✅ |
| MapLibre worker (`/maplibre-worker.js`) | ✅ |
| Konsol hatası | **0** |

### 3.8 11 Aralık 2026 güncel testleri (web preview `http://localhost:4174`)

| Script | Sonuç |
|---|---|
| `qa.mjs`, `qa2.mjs`, `qa3.mjs`, `qa5.mjs`, `qa-new.mjs` | ✅ konsol hatası **0** |
| `qa-daily.mjs` | ✅ boş panel 1; boş haritaya dokununca panel korunuyor; görevler 1/3 → 2/3 → 3/3 |
| `qa-friends.mjs` | ✅ iki taraf arkadaş ekledi; hediye kodu üretildi (QR var); karşı taraf aldı; kamera önizlemesi açıldı; hata yok |
| `qa-camera.mjs` | ✅ kamera izni verilmeyen tarayıcıda “Kamera izni verilmedi. Ayarlardan izin ver veya kodla ekle.” mesajı göründü; “Kodla ekle” sekmesinden `EGE-TEST-0001` koduyla arkadaş eklendi; konsol hatası **0** |
| `qa-memory.mjs` | ✅ kod 170 karakter, QR üretildi; karşı taraf defterinde “gönderen Ada” göründü; tekrar kullanım reddedildi |
| `qa-memory-target.mjs` | ✅ 3 karakter (Ada/Bora/Cem, ayrı oturumlar); hedef chip listesi ["Herkes (açık kod)", "Bora", "Cem"]; hedefe özel kod 191 karakter + QR; hedef olmayan C: 0 anı + "Geçersiz kod"; hedef B: 1 anı + "gönderen Ada", ikinci denemede 1 anı + hata; "Herkes" koduyla C: 1 anı; konsol hataları 0 |
| `qa-multi.mjs` | ✅ 3 izole context (Ada/Bora/Cem; ayrı IndexedDB ve `EGE-XXXX-XXXX` kodları, üçü de farklı); A↔B ve C→A arkadaş, her birinde 1 arkadaş satırı; B→A hediye kodu 231 karakter, hedef olmayan C “Geçersiz kod” ile 0 hediye, A 1 hediye aldı, A aynı kodu ikinci kez alamadı (1 hediye + hata), B kendi hediyesini alamadı (0); A açık anı kodunu paylaştı, C “gönderen Ada” ile 1 anı aldı, C aynı cihazda ikinci kez alamadı (1 anı + hata), B kendi cihazında bir kez aldı (1 anı); liderlik kişinin kendi çevresiyle sınırlı (A [Ada, Bora], B [Bora, Ada], C [Cem, Ada]); konsol hatası A/B/C hepsi `[]` |
| `qa-coords.mjs` | ⚠️ yalnızca teknopark ve hastane için bina katmanı uyarısı (bilinçli kabul edildi) |

Davranış notları:

- Takma ad onboarding’de zorunlu: en az 2 karakter olmadan “Başla” pasif, boş bırakılamaz.
- Boş haritaya dokununca artık otomatik olarak bir fakülte (Edebiyat) seçilmiyor; “Bir durağa dokun” boş paneli çıkıyor, isteyen “Yakınımdaki durağı bul” ile en yakını açıyor.
- Günlük görevler gün içinde sabit: `daily {date, questIds}` olarak saklanıyor, aynı gün liste değişmiyor; ilerleme 1/3 → 2/3 → 3/3.
- Arkadaş sistemi: `EGE-XXXX-XXXX` kod ile ekleme, QR gösterme (kendi kartı), kamera ile QR tarama (jsqr, kamera izni), arkadaş listesi, XP liderlik tablosu.
- Hediyeler: 4 hediye (kahve, çiçek, yıldız, kitap), sunucusuz base64url hediye kodu + QR, kod yapıştırıp alma; aynı hediye ikinci kez alınamaz, alınanlar “Gelen hediyeler”de.
- Anı paylaşımı: anı defterindeki bir anıyı kod/QR olarak arkadaşa gönderme ve “Anı kodu kullan” ile deftere ekleme; paylaşılan anıda “gönderen \<ad\>” etiketi; aynı cihazda ikinci kez kullanılamaz (açık kod, her arkadaş kendi cihazında bir kez), +15 XP. Anı paylaş modalında “Kime?” chip satırından “Herkes (açık kod)” veya belirli arkadaş seçilebilir; arkadaş seçilirse kod hedefe özel olur, sadece o kullanıcı alabilir ve başkası “Geçersiz kod” görür; “Herkes” seçilirse açık kod olur, her arkadaş kendi cihazında bir kez alabilir.

---

## 4. Android APK testleri

### 4.1 APK v2 — yeni (emülatör doğrulaması)

> Yeni APK derlendi ve emülatörde doğrulandı: `build/egeyi-kesfet-v2.apk` (6,2 MB / 6.513.255 bayt, debug imzalı, paket `tr.edu.ege.kesfet`, sürüm 1.1 (versionCode 2), minSdk 23 / targetSdk 35). `AndroidManifest`’te CAMERA izni var; APK, güncel web içeriğini (arkadaş seçimli anı paylaşımı dahil) içeriyor.
> Build: `npm run build && npx cap sync android && cd android && ./gradlew assembleDebug`
> Test scripti: `app/scripts/apk-smoke-v2.mjs` (CDP ile onboarding + marker/özellik kontrolü)

Cihaz: emülatör (Android 14)
Kurulum/test: temiz kurulum, `adb shell pm clear` sonrası

| Test (v2) | Sonuç |
|---|---|
| Onboarding (takma ad) | ✅ `adb shell pm clear` sonrası takma adla tamamlandı, “Başla” butonu çalıştı |
| Harita markerları | ✅ 55 marker |
| Boş harita paneli | ✅ 1 panel (“Bir durağa dokun”) |
| Günlük görev sayacı | ✅ 0/3 başladı |
| Profil sekmeleri/bölümleri | ✅ “Arkadaşlar / Arkadaş çevresi / Gelen hediyeler” göründü |
| Anılar butonları | ✅ “Anı ekle” + “Anı kodu kullan” göründü |
| Sürüm (`dumpsys package`) | ✅ versionCode=2, versionName=1.1 |
| CAMERA izni | ✅ `AndroidManifest`’te var |

### 4.2 APK v1 — eski (tarihsel sonuçlar, silinmedi)

> Aşağıdaki sonuçlar eski v1 build’ine aittir (27 POI, marker bug); bu dosya **kullanılmamalı**.

Cihaz: emülatör `ege` (Pixel 5 profili, 1080×2340)
Kurulum: `adb install build/egeyi-kesfet-demo.apk`

| Test | Sonuç |
|---|---|
| Temiz kurulum | ✅ |
| İlk açılış (onboarding) | ✅ |
| Türkçe → harita | ✅ |
| Harita karoları + 27 marker (APK v1) | ✅ |
| MapLibre durumu (`loaded`, `style`, `zoom`) | ✅ |
| Marker dokunma → seçim | ✅ |
| Keşif modalı (dokunma) | ✅ |
| Quiz + keşif tamamlama | ✅ +70 XP |
| Rozet bildirimi | ✅ “İlk Adım” |
| Koleksiyon 1/27 (APK v1) | ✅ |
| Gerçek konum (izin + `geo fix`) | ✅ `KONUM`, kullanıcı noktası |
| Mesafe/yarıçap (“Keşfet” pasif) | ✅ |
| Koyu tema | ✅ |
| Paylaşım kartı + Android paylaşım sayfası | ✅ |
| Uygulamayı kapat/aç → ilerleme | ✅ 70 XP korundu |
| Durum çubuğu | ✅ lacivert + beyaz ikon |
| Çökme / fatal log | **0** |
| APK izinleri | INTERNET, FINE/COARSE_LOCATION (v1) · CAMERA v2 manifestinde var |
| APK paket adı | `tr.edu.ege.kesfet` |
| minSdk / targetSdk | 23 / 35 |

### WebGL / ekran görüntüsü notu

Emülatörde `adb screencap` ve CDP `Page.captureScreenshot`, WebGL katmanını görüntüye dahil etmiyor (harita boş görünüyor). Aynı anda alınan `screenrecord` videosunda harita eksiksiz görünüyor; ayrıca `__egeMap` durumu `loaded=true`, `style=true`, `areTilesLoaded=true` dönüyor. Bu bir uygulama hatası değil, emülatörün ekran görüntüsü alma davranışıdır. Harita doğrulaması video karesiyle yapıldı (`docs/gorseller/apk-harita.png`).

---

## 5. Doğrulanan ekranlar

| Ekran | Dosya |
|---|---|
| APK onboarding | `docs/gorseller/apk-onboarding.png` |
| APK harita | `docs/gorseller/apk-harita.png` |
| APK keşif sonucu | `docs/gorseller/apk-kesif.png` |
| APK koleksiyon | `docs/gorseller/apk-koleksiyon.png` |
| APK paylaşım sayfası | `docs/gorseller/apk-paylasim.png` |
| Web harita | `docs/gorseller/harita.png` |
| Web keşif | `docs/gorseller/kesif.png` |
| Web paylaşım | `docs/gorseller/paylasim.png` |
| Web profil | `docs/gorseller/profil.png` |

---

## 6. Bilinen sınırlar (demo)

- Arkadaş, hediye ve anı paylaşımı sunucusuz kod/QR ile yapılır; karşı tarafın kodu/QR’ı kullanması gerekir, otomatik senkron yok.
- Liderlik tablosu cihazda tutulur (sunucu yok).
- APK v2 derlendi ve emülatörde doğrulandı (`build/egeyi-kesfet-v2.apk`, 55 durak, CAMERA izinli); eski v1 (`build/egeyi-kesfet-demo.apk`) kullanılmamalı.
- Harita çevrimdışı değil; internet gerekir.
- Web ve APK v2 içerik 55 durak; eski APK v1 27 duraktı (tarihsel). Yayın öncesi birim onayı gerekli.
- APK **debug** imzalıdır; mağaza dağıtımı için release keystore gerekir.
- iOS paketi üretilmedi.

---

## 7. APK özeti (v2 — yeni)

```
Dosya:   build/egeyi-kesfet-v2.apk
Boyut:   6,2 MB (6.513.255 bayt)
Paket:   tr.edu.ege.kesfet
Sürüm:   1.1 (versionCode 2)
Min SDK: 23
Target:  35
İmza:    debug
SHA-256: f1f90c0d0c6e8b9f69b9a133e6f59cb34108e71fd93ee47104095f1eedf241d4
```

Kurulum:

```bash
adb install build/egeyi-kesfet-v2.apk
```

Build:

```bash
npm run build && npx cap sync android && cd android && ./gradlew assembleDebug
```

`AndroidManifest`’te CAMERA izni var; v2 derlemesi güncel web içeriğini (arkadaş seçimli anı paylaşımı dahil) içeriyor. Emülatör (Android 14) temiz kurulum testi: `adb shell pm clear` sonrası onboarding takma adla tamamlandı (“Başla” butonu çalıştı), haritada 55 marker, boş harita paneli 1, günlük görev sayacı 0/3 başladı, Profil’de “Arkadaşlar / Arkadaş çevresi / Gelen hediyeler”, Anılar’da “Anı ekle” + “Anı kodu kullan” butonları göründü; `dumpsys package` versionCode=2, versionName=1.1. Test scripti: `app/scripts/apk-smoke-v2.mjs`.

### Eski v1 özeti (tarihsel)

```
Dosya:   build/egeyi-kesfet-demo.apk
Boyut:   9,1 MB
Paket:   tr.edu.ege.kesfet
Sürüm:   1.0 (versionCode 1)
Min SDK: 23
Target:  35
SHA-256: 01260f5451bc413d795cdbbe6581bf9cea913e1beaf1a2351dab7c92a72b1373
```

> Bu dosya **v1**’dir: 27 durak ve marker hizası düzeltmesi öncesi. **Kullanılmamalı.**
