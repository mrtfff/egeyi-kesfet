# Ege’yi Keşfet — Çalışan Demo

Ege Üniversitesi Bornova kampüsünde geçen, konum tabanlı keşif oyununun **çalışan web prototipi**. Sunucu yok; tüm veri tarayıcıda.

![Harita](../docs/gorseller/harita.png)

## Ne var?

| Özellik | Durum |
|---|---|
| Onboarding (TR/EN, demo/gerçek konum); takma ad zorunlu (en az 2 karakter olmadan “Başla” pasif) | ✅ |
| Gerçek OSM haritası (MapLibre + OpenFreeMap) | ✅ |
| Boş harita paneli (“Bir durağa dokun”; otomatik seçim yok, “Yakınımdaki durağı bul”) | ✅ |
| 55 kampüs durağı, kategori filtreleri | ✅ |
| ~3.6 km² kampüs oyun alanı (44 noktalı konkav hull, `src/data/campus.ts`) | ✅ |
| Demo modu (konum izni olmadan keşif) | ✅ |
| Gerçek konum + yarıçap kontrolü | ✅ |
| Keşif kartı: hikâye, “biliyor muydun”, quiz | ✅ |
| Günlük 3 görev (gün içinde sabit: `daily {date, questIds}`; ilerleme 1/3 → 2/3 → 3/3) | ✅ |
| XP, seviye, 12 rozet | ✅ |
| Anı defteri (not + fotoğraf) | ✅ |
| Paylaşılabilir anı kartı (PNG) | ✅ |
| Anı paylaşımı (kod/QR ile arkadaşa özel veya açık kod gönderme, “Anı kodu kullan” ile ekleme; “Kime?” bölümünden “Herkes (açık kod)” veya belirli arkadaş seçilir, hedefe özel kodda başkası “Geçersiz kod” görür; “gönderen \<ad\>” etiketi, aynı kod ikinci kez eklenemez, +15 XP) | ✅ |
| Açık/koyu tema (saate göre otomatik) | ✅ |
| Prosedürel ses (Web Audio, dosyasız) | ✅ |
| Arkadaş ekleme (`EGE-XXXX-XXXX` kod), arkadaş listesi, XP liderlik tablosu | ✅ |
| QR gösterme (kendi kartı) + kamera ile QR tarama (jsqr, kamera izni) | ✅ |
| Hediyeler (4: kahve, çiçek, yıldız, kitap; base64url kod + QR, kodla alma, aynı hediye ikinci kez alınamaz, “Gelen hediyeler”) | ✅ |
| Yedek indir / yükle, sıfırla | ✅ |
| TR/EN tüm arayüz ve içerik | ✅ |

## Çalıştırma

Gereksinim: **Node 20.19+**

```bash
cd app
npm install
npm run dev
```

Aç: <http://localhost:5173>

Üretim derlemesi:

```bash
npm run build
npm run preview   # test adresi: http://localhost:4174 (telefondan test için bilgisayarın LAN IP'si, aynı Wi-Fi)
```

> Harita karoları internetten gelir (OpenFreeMap). Uygulama çevrimdışıyken arayüz açılır ama harita boş kalır. Çevrimdışı kampüs paketi sonraki adım.

## Android APK

> **Not:** Yeni APK **v2 derlendi ve emülatörde (Android 14) doğrulandı**. `../build/egeyi-kesfet-demo.apk` eski v1 build’idir (27 durak, marker bug) ve **kullanılmamalı**. `AndroidManifest`’te CAMERA izni var; v2, güncel web içeriğini (arkadaş seçimli anı paylaşımı dahil) içeriyor.

Hazır demo APK: **`../build/egeyi-kesfet-v2.apk`** (6,2 MB / 6.513.255 bayt, debug imzalı).

```bash
adb install ../build/egeyi-kesfet-v2.apk
# veya telefona kopyalayıp "bilinmeyen kaynaklara izin ver" ile kur
```

| Alan | Değer |
|---|---|
| Paket | `tr.edu.ege.kesfet` |
| Sürüm | 1.1 (2) |
| minSdk / targetSdk | 23 / 35 |
| İzinler | INTERNET, ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION, CAMERA (v2) |
| SHA-256 | `f1f90c0d0c6e8b9f69b9a133e6f59cb34108e71fd93ee47104095f1eedf241d4` |

### APK’yı yeniden derleme

Gereksinim: **JDK 21**, Android SDK 35, Gradle wrapper.

```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
# çıktı: android/app/build/outputs/apk/debug/app-debug.apk
```

Notlar:

- `capacitor.config.ts` → `androidScheme: "https"` (güvenli bağlam, konum, clipboard).
- Kotlin çakışması için `android/app/build.gradle` içinde `kotlin-stdlib-jdk7/jdk8` hariç tutulur.
- MapLibre worker’ı `/maplibre-worker.js` olarak `public/`e kopyalanır (`predev`/`prebuild`); Android WebView’de MIME sorunu çıkmaz.
- Durum çubuğu `@capacitor/status-bar`, paylaşım `@capacitor/share` + `@capacitor/filesystem` ile yapılır.
- APK **debug** anahtarıyla imzalanmıştır; mağaza için release keystore gerekir.

## Teknoloji

- **Vite + React 19 + TypeScript**
- **MapLibre GL JS** + OpenFreeMap (OpenStreetMap verisi)
- **Dexie / IndexedDB** — yerel kalıcılık
- **Zustand** — durum
- **qrcode + jsqr** — QR gösterme ve kamera ile QR tarama
- **lucide-react** — ikonlar
- **Web Audio API** — prosedürel ambiyans ve çınlamalar
- **Canvas API** — 1080×1350 anı kartı

## Klasör yapısı

```
app/
├── index.html
├── public/               # ikonlar, manifest
├── scripts/              # Playwright QA scriptleri
└── src/
    ├── App.tsx           # kabuk, sekmeler, modaller
    ├── styles.css        # arayüz
    ├── data/content.json # 55 POI + quiz + kaynak
    │   └── campus.ts     # ~3.6 km² kampüs sınırı (44 noktalı konkav hull)
    ├── lib/
    │   ├── store.ts      # Zustand + kalıcılık
    │   ├── db.ts         # Dexie
    │   ├── game.ts       # seviye, mesafe, rozet, görev
    │   ├── share.ts      # anı kartı
    │   ├── audio.ts      # prosedürel ses
    │   └── i18n.ts       # TR/EN
    └── components/       # ekranlar ve modaller
```

## İçerik

- `src/data/content.json` — 55 durak; her birinde TR/EN ad, hikâye, bilgi, en az 2 kaynak ve quiz.
- Koordinatlar OpenStreetMap’ten alındı; isimler ve genel bilgiler resmî sayfalarla uyumlu tutuldu.
- **Yayın öncesi:** tarih/başarı iddiaları ilgili birimce doğrulanmalı. Şu anki metinler demo amaçlı, temkinli ve genel.

## Veri ve gizlilik

- Konum **cihazdan çıkmaz**; hiçbir sunucuya gönderilmez. QR tarama için kamera izni istenir.
- Sunucu, hesap, bulut yedek yok.
- Tüm ilerleme IndexedDB’de (`ege-kesfet`).
- Yedek: Ayarlar → “Yedeği indir” (JSON). Başka cihazda “Yedekten yükle”.

## Harita atfı

Harita verisi © OpenStreetMap katkıcıları (ODbL). Karolar OpenFreeMap üzerinden gelir. Atıf, haritanın sağ altında görünür. Ticari/yoğun kullanımda kendi tile sunucunuzu veya PMTiles paketinizi kullanın.

## Test

Playwright ile uçtan uca kontrol:

```bash
# Chromium yolu (varsayılan: ~/.cache/ms-playwright/...)
export CHROME=$(ls -d ~/.cache/ms-playwright/chromium-*/chrome-linux*/chrome | tail -1)

node scripts/qa.mjs    # onboarding → keşif → koleksiyon → anı → paylaşım → profil → ayarlar
node scripts/qa2.mjs   # İngilizce + kalıcılık + yedek indirme
node scripts/qa3.mjs   # gerçek konum + yedek indirme + paylaşım
node scripts/qa5.mjs   # yedek yükleme + sıfırlama
node scripts/qa-new.mjs
node scripts/qa-daily.mjs    # boş panel + görevler 1/3 → 2/3 → 3/3
node scripts/qa-friends.mjs  # iki taraf arkadaş + hediye kodu/QR + kamera önizlemesi
node scripts/qa-memory.mjs   # 170 karakter kod + “gönderen Ada” + tekrar reddi
node scripts/qa-memory-target.mjs # 3 karakter (Ada/Bora/Cem, ayrı oturumlar): hedef chip listesi ["Herkes (açık kod)", "Bora", "Cem"]; hedefe özel kod 191 karakter + QR; hedef olmayan C: 0 anı + “Geçersiz kod”; hedef B: 1 anı + “gönderen Ada”, ikinci denemede 1 anı + hata; “Herkes” koduyla C: 1 anı; konsol hataları 0
node scripts/qa-coords.mjs   # koordinat denetimi (teknopark/hastane bina katmanı uyarısı bilinçli kabul edildi)
```

11 Aralık 2026’da `qa`, `qa2`, `qa3`, `qa5`, `qa-new`, `qa-daily`, `qa-friends` ve `qa-memory` web preview üzerinde (`http://localhost:4174`) konsol hatasız geçti. Hedef adresler scriptlerde tanımlıdır; çalıştırmadan önce ilgili önizlemenin açık olduğundan emin olun.

## Bilinen sınırlar

- **Arkadaş/hediye/Anı paylaşımı sunucusuzdur.** Kod/QR karşıya iletilip orada kullanılır; otomatik senkron yok.
- **Liderlik tablosu cihazda tutulur.** Sunucu yok; tablo eklenen arkadaşların XP özetiyle oluşur.
- **APK v2 derlendi ve emülatörde doğrulandı** (`../build/egeyi-kesfet-v2.apk`, CAMERA izinli). Eski v1 (`../build/egeyi-kesfet-demo.apk`) kullanılmamalı.
- **Harita çevrimdışı değil.** PMTiles kampüs paketi eklenmedi.
- **iOS PWA:** arka plan konum/bildirim yok.
- **GPS sahteleme** engellenemez; ödüller kozmetik.
- **Resmî değil:** logo ve marka kullanımı Ege Üniversitesi’nin onayına tabidir.
- İçerik 55 durak; hedef 70. Yeni duraklar `content.json`’a eklenir, kod değişmez.

## Sonraki adımlar

1. APK v2 (CAMERA izinli) derlendi ve emülatörde doğrulandı; yayın öncesi birim onayı ve release imzası.
2. Kampüs PMTiles paketi ile çevrimdışı harita.
3. İçerik 70 durağa çıkar; birim onayı.
4. Capacitor ile iOS/Android paketleme.
5. Erişilebilirlik ve performans turu.

## Tasarım

Arayüz `../tokens/tokens.css` ve `../tokens/ege-ui.css` üzerine kurulu. Marka kuralları `../BRAND.md`, sistem `../DESIGN.md`.
