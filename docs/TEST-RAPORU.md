# Test Raporu — Ege’yi Keşfet Demo

Tarih: **10 Aralık 2026**
Kapsam: web prototipi + Android APK
Sonuç: **Geçti** — kritik akışlarda hata yok.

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
| APK | `build/egeyi-kesfet-demo.apk` · 9.1 MB · debug imzalı |

---

## 2. Statik kontroller

| Kontrol | Komut | Sonuç |
|---|---|---|
| TypeScript | `npm run typecheck` (`tsc --noEmit`) | ✅ 0 hata |
| Web derlemesi | `npm run build` | ✅ başarılı |
| İçerik JSON | `python3 -m json.tool` + şema kontrolü | ✅ 27 POI, 27 quiz |
| APK manifest | `aapt dump badging` | ✅ paket/izinler doğru |
| APK imzası | `apksigner verify --print-certs` | ✅ debug sertifikası |
| APK içeriği | `unzip -l` | ✅ `assets/public/index.html`, worker, SW, manifest |

---

## 3. Web testleri (Playwright)

Komutlar `app/` içinde, üretim önizlemesine (`http://localhost:4173/`) karşı çalıştırıldı.

### 3.1 `qa.mjs` — ana akış

| Adım | Sonuç |
|---|---|
| Türkçe onboarding (3 adım) | ✅ |
| Harita + 27 marker | ✅ |
| Marker seçimi → alt kart | ✅ |
| Keşif modalı | ✅ |
| Quiz cevabı + tamamlama | ✅ |
| Sonuç: +70 XP, “İlk Adım” rozeti | ✅ |
| Koleksiyon 1/27 | ✅ |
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
| Koleksiyon kalıcılığı | ✅ `1 / 27` |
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

### 3.4 `qa5.mjs` — yedek/sıfırlama

| Adım | Sonuç |
|---|---|
| Keşif + yedek al | ✅ |
| Yedeği değiştirip yükle (500 XP) | ✅ `Lv 2 · 500 XP` |
| Sıfırla | ✅ onboarding’e döndü |
| Konsol hatası | **0** |

### 3.5 Üretim worker kontrolü

| Kontrol | Sonuç |
|---|---|
| `npm run build` sonrası harita | ✅ |
| MapLibre worker (`/maplibre-worker.js`) | ✅ |
| Konsol hatası | **0** |

---

## 4. Android APK testleri

Cihaz: emülatör `ege` (Pixel 5 profili, 1080×2340)
Kurulum: `adb install build/egeyi-kesfet-demo.apk`

| Test | Sonuç |
|---|---|
| Temiz kurulum | ✅ |
| İlk açılış (onboarding) | ✅ |
| Türkçe → harita | ✅ |
| Harita karoları + 27 marker | ✅ |
| MapLibre durumu (`loaded`, `style`, `zoom`) | ✅ |
| Marker dokunma → seçim | ✅ |
| Keşif modalı (dokunma) | ✅ |
| Quiz + keşif tamamlama | ✅ +70 XP |
| Rozet bildirimi | ✅ “İlk Adım” |
| Koleksiyon 1/27 | ✅ |
| Gerçek konum (izin + `geo fix`) | ✅ `KONUM`, kullanıcı noktası |
| Mesafe/yarıçap (“Keşfet” pasif) | ✅ |
| Koyu tema | ✅ |
| Paylaşım kartı + Android paylaşım sayfası | ✅ |
| Uygulamayı kapat/aç → ilerleme | ✅ 70 XP korundu |
| Durum çubuğu | ✅ lacivert + beyaz ikon |
| Çökme / fatal log | **0** |
| APK izinleri | INTERNET, FINE/COARSE_LOCATION |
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

- Arkadaşlık/hediye P2P’si yok; yalnızca kimlik + QR gösterimi var.
- Liderlik tablosu yerel (sunucu yok).
- Harita çevrimdışı değil; internet gerekir.
- İçerik 27 durak; yayın öncesi birim onayı gerekli.
- APK **debug** imzalıdır; mağaza dağıtımı için release keystore gerekir.
- iOS paketi üretilmedi.

---

## 7. APK özeti

```
Dosya:   build/egeyi-kesfet-demo.apk
Boyut:   9,1 MB
Paket:   tr.edu.ege.kesfet
Sürüm:   1.0 (versionCode 1)
Min SDK: 23
Target:  35
SHA-256: 01260f5451bc413d795cdbbe6581bf9cea913e1beaf1a2351dab7c92a72b1373
```

Kurulum:

```bash
adb install build/egeyi-kesfet-demo.apk
```
