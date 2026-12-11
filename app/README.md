# Ege’yi Keşfet — Çalışan Demo

Ege Üniversitesi Bornova kampüsünde geçen, konum tabanlı keşif oyununun **çalışan web prototipi**. Sunucu yok; tüm veri tarayıcıda.

![Harita](../docs/gorseller/harita.png)

## Ne var?

| Özellik | Durum |
|---|---|
| Onboarding (TR/EN, demo/gerçek konum) | ✅ |
| Gerçek OSM haritası (MapLibre + OpenFreeMap) | ✅ |
| 27 kampüs durağı, kategori filtreleri | ✅ |
| Demo modu (konum izni olmadan keşif) | ✅ |
| Gerçek konum + yarıçap kontrolü | ✅ |
| Keşif kartı: hikâye, “biliyor muydun”, quiz | ✅ |
| Günlük 3 görev | ✅ |
| XP, seviye, 12 rozet | ✅ |
| Anı defteri (not + fotoğraf) | ✅ |
| Paylaşılabilir anı kartı (PNG) | ✅ |
| Açık/koyu tema (saate göre otomatik) | ✅ |
| Prosedürel ses (Web Audio, dosyasız) | ✅ |
| Ege Kimliği + arkadaş QR’ı | ✅ (okuma tarafı yakında) |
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
npm run preview   # http://localhost:4173
```

> Harita karoları internetten gelir (OpenFreeMap). Uygulama çevrimdışıyken arayüz açılır ama harita boş kalır. Çevrimdışı kampüs paketi sonraki adım.

## Android APK

Hazır demo APK: **`../build/egeyi-kesfet-demo.apk`** (9,1 MB, debug imzalı).

```bash
adb install ../build/egeyi-kesfet-demo.apk
# veya telefona kopyalayıp "bilinmeyen kaynaklara izin ver" ile kur
```

| Alan | Değer |
|---|---|
| Paket | `tr.edu.ege.kesfet` |
| Sürüm | 1.0 (1) |
| minSdk / targetSdk | 23 / 35 |
| İzinler | INTERNET, ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION |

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
- **qrcode** — kimlik QR’ı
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
    ├── data/content.json # 27 POI + quiz + kaynak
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

- `src/data/content.json` — 27 durak; her birinde TR/EN ad, hikâye, bilgi, en az 2 kaynak ve quiz.
- Koordinatlar OpenStreetMap’ten alındı; isimler ve genel bilgiler resmî sayfalarla uyumlu tutuldu.
- **Yayın öncesi:** tarih/başarı iddiaları ilgili birimce doğrulanmalı. Şu anki metinler demo amaçlı, temkinli ve genel.

## Veri ve gizlilik

- Konum **cihazdan çıkmaz**; hiçbir sunucuya gönderilmez.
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
```

Scriptler `http://localhost:5175/` varsayar; farklı port için `URL=...` verin.

## Bilinen sınırlar

- **Arkadaşlık/hediye P2P’si yok.** Kimlik ve QR gösterimi var; tarama, hediye bileti ve arkadaş tablosu sonraki faz.
- **Liderlik tablosu yerel.** Sunucu olmadığı için yalnızca “sen” satırı var.
- **Harita çevrimdışı değil.** PMTiles kampüs paketi eklenmedi.
- **iOS PWA:** arka plan konum/bildirim yok.
- **GPS sahteleme** engellenemez; ödüller kozmetik.
- **Resmî değil:** logo ve marka kullanımı Ege Üniversitesi’nin onayına tabidir.
- İçerik 27 durak; hedef 70. Yeni duraklar `content.json`’a eklenir, kod değişmez.

## Sonraki adımlar

1. QR okuma + imzalı hediye bileti + arkadaş özeti (sunucusuz P2P).
2. Kampüs PMTiles paketi ile çevrimdışı harita.
3. İçerik 70 durağa çıkar; birim onayı.
4. Capacitor ile iOS/Android paketleme.
5. Erişilebilirlik ve performans turu.

## Tasarım

Arayüz `../tokens/tokens.css` ve `../tokens/ege-ui.css` üzerine kurulu. Marka kuralları `../BRAND.md`, sistem `../DESIGN.md`.
