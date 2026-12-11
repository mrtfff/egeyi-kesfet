# Ege’yi Keşfet — Marka Kiti, Tasarım Sistemi ve Çalışan Demo

[![CI](https://github.com/mrtfff/egeyi-kesfet/actions/workflows/ci.yml/badge.svg)](https://github.com/mrtfff/egeyi-kesfet/actions/workflows/ci.yml)
[![Pages](https://github.com/mrtfff/egeyi-kesfet/actions/workflows/pages.yml/badge.svg)](https://github.com/mrtfff/egeyi-kesfet/actions/workflows/pages.yml)
[![Sürüm](https://img.shields.io/github/v/release/mrtfff/egeyi-kesfet?label=s%C3%BCr%C3%BCm&color=242368)](https://github.com/mrtfff/egeyi-kesfet/releases/latest)
[![Lisans](https://img.shields.io/badge/lisans-MIT%20(kod)-80CDEC)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-web%20%7C%20android-242368)](#android-apk)

**Canlı demo:** <https://mrtfff.github.io/egeyi-kesfet/>

Ege Üniversitesi için geliştirilecek uygulama/oyun projelerinde kullanılmak üzere hazırlanmış **marka varlıkları + tasarım sistemi**.

Resmî kaynaklardan (2018 kurumsal kimlik kılavuzu ve `egelogo.ege.edu.tr` arşivi) indirilen logolar, renk değerleri, fontlar ve doku; ardından uygulama/oyun bağlamı için token’lara ve kurallara dönüştürüldü.

**Çalışan demo:** `app/` altında Vite + React + MapLibre ile yazılmış, sunucusuz, 55 kampüs duraklı web prototipi.

---

## Hızlı başlangıç

1. **Görsel kontrol:** `brand/board.html` dosyasını tarayıcıda açın.
2. **Kurallar:** `BRAND.md` (marka gerçeği) ve `DESIGN.md` (tasarım sistemi).
3. **Kod:** `tokens/tokens.css` + `tokens/ege-ui.css` dosyalarını projeye ekleyin.

```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="tokens/ege-ui.css">

<button class="ege-btn">Keşfetmeye başla</button>
<div class="ege-wave"></div>
```

> Yollar proje köküne göredir. `tokens.css` fontları `../brand/fonts/`, `ege-ui.css` dalgayı `../brand/doku/` altından yükler.

---

## Çalışan demo

**Tarayıcıda dene:** <https://mrtfff.github.io/egeyi-kesfet/> (GitHub Pages, güncel `main`)

```bash
cd app
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview  # üretim önizleme (http://localhost:4174; telefondan test için bilgisayarın LAN IP'si)
```

- **Harita:** gerçek OpenStreetMap verisi, 55 duraklı ve ~3.6 km² oyun alanlı Bornova kampüsü (44 noktalı konkav hull, `src/data/campus.ts`).
- **Takma ad zorunlu:** onboarding’de en az 2 karakter olmadan “Başla” pasif; boş bırakılamaz.
- **Boş harita:** boş alana dokununca otomatik seçim yok; “Bir durağa dokun” paneli çıkıyor, isteyen “Yakınımdaki durağı bul” ile en yakını açıyor.
- **Oyun:** demo/gerçek konum, keşif kartları, quiz, XP, 12 rozet.
- **Günlük görevler:** gün içinde sabit (`daily {date, questIds}`); aynı gün liste değişmiyor, ilerleme 1/3 → 2/3 → 3/3.
- **Arkadaşlar:** `EGE-XXXX-XXXX` kod ile ekleme, QR gösterme (kendi kartı), kamera ile QR tarama (jsqr, kamera izni), arkadaş listesi, XP liderlik tablosu.
- **Hediyeler:** 4 hediye (kahve, çiçek, yıldız, kitap), sunucusuz base64url hediye kodu + QR, kod yapıştırıp alma; aynı hediye ikinci kez alınamaz, alınanlar “Gelen hediyeler”de.
- **Anı defteri:** not + fotoğraf, paylaşılabilir 1080×1350 PNG kart; anıyı kod/QR ile arkadaşa özel veya açık kod olarak gönderme ve “Anı kodu kullan” ile deftere ekleme (“Kime?” bölümünden “Herkes (açık kod)” veya belirli arkadaş seçilir; hedefe özel kodda başkası “Geçersiz kod” görür; “gönderen \<ad\>” etiketi, aynı kod ikinci kez eklenemez, +15 XP).
- **Sunucusuz:** tüm veri IndexedDB’de; yedek indir/yükle.
- **TR/EN**, açık/koyu tema, prosedürel ses.

### Test

11 Aralık 2026’da web preview (`http://localhost:4174`) üzerinde aşağıdaki scriptler konsol hatasız geçti:

```bash
cd app
node scripts/qa.mjs
node scripts/qa2.mjs
node scripts/qa3.mjs
node scripts/qa5.mjs
node scripts/qa-new.mjs
node scripts/qa-daily.mjs    # boş panel + görevler 1/3 → 2/3 → 3/3
node scripts/qa-friends.mjs  # arkadaş + hediye kodu/QR + kamera önizlemesi
node scripts/qa-memory.mjs   # 170 karakter kod + “gönderen Ada” + tekrar reddi
node scripts/qa-memory-target.mjs # 3 karakter (Ada/Bora/Cem, ayrı oturumlar): hedef chip listesi ["Herkes (açık kod)", "Bora", "Cem"]; hedefe özel kod 191 karakter + QR; hedef olmayan C: 0 anı + “Geçersiz kod”; hedef B: 1 anı + “gönderen Ada”, ikinci denemede 1 anı + hata; “Herkes” koduyla C: 1 anı; konsol hataları 0
```

`qa-coords` yalnızca teknopark ve hastane için bina katmanı uyarısı veriyor (bilinçli kabul edildi). Detay: [`docs/TEST-RAPORU.md`](docs/TEST-RAPORU.md) · Manuel liste: [`docs/WEB-TEST.md`](docs/WEB-TEST.md)

Detay ve test: [`app/README.md`](app/README.md) · Koordinat denetimi: [`docs/KOORDINAT-DENETIMI.md`](docs/KOORDINAT-DENETIMI.md) · Ekranlar: [`docs/gorseller/`](docs/gorseller/)

![Harita](docs/gorseller/harita.png)

### Android APK

> **Not:** Yeni APK **v2 derlendi ve emülatörde (Android 14) doğrulandı**. Eski `build/egeyi-kesfet-demo.apk` v1’dir (27 durak, marker bug) ve **kullanılmamalı**. `AndroidManifest`’te CAMERA izni var; v2, güncel web içeriğini (arkadaş seçimli anı paylaşımı dahil) içeriyor.

Hazır APK: **`build/egeyi-kesfet-v2.apk`** (6,2 MB / 6.513.255 bayt, debug imzalı)

```bash
adb install build/egeyi-kesfet-v2.apk
```

| Alan | Değer |
|---|---|
| Paket | `tr.edu.ege.kesfet` |
| Sürüm | 1.1 (2) |
| minSdk / targetSdk | 23 / 35 |
| SHA-256 | `f1f90c0d0c6e8b9f69b9a133e6f59cb34108e71fd93ee47104095f1eedf241d4` |

Test raporu: [`docs/TEST-RAPORU.md`](docs/TEST-RAPORU.md) · APK ekranları: [`docs/gorseller/`](docs/gorseller/)

![APK harita](docs/gorseller/apk-harita.png)

### İndirme ve sürümler

| Ne? | Nerede? |
|---|---|
| Web demosu (güncel) | <https://mrtfff.github.io/egeyi-kesfet/> |
| Android APK | [Son sürüm](https://github.com/mrtfff/egeyi-kesfet/releases/latest) · [`build/egeyi-kesfet-v2.apk`](build/egeyi-kesfet-v2.apk) |
| Sürüm notları | [`CHANGELOG.md`](CHANGELOG.md) |
| Tüm sürümler | <https://github.com/mrtfff/egeyi-kesfet/releases> |

APK bütünlüğünü doğrulama:

```bash
sha256sum -c build/SHA256SUMS
```

### Ekranlar

| Keşif kartı | Anı defteri | Paylaşım |
|---|---|---|
| ![Keşif](docs/gorseller/kesif.png) | ![Anılar](docs/gorseller/anilar.png) | ![Paylaşım](docs/gorseller/paylasim.png) |

| Masaüstü | Koyu tema | Profil |
|---|---|---|
| ![Masaüstü](docs/gorseller/masaustu.png) | ![Koyu tema](docs/gorseller/harita-koyu.png) | ![Profil](docs/gorseller/profil.png) |

| Koleksiyon (55 durak) | Yüksekokul filtresi |
|---|---|
| ![Koleksiyon](docs/gorseller/koleksiyon.png) | ![Yüksekokul filtresi](docs/gorseller/yuksekokul-filtresi.png) |

---

## Oyun konsepti

Bu kit, **“Ege’yi Keşfet”** adlı konum tabanlı keşif oyununun marka ve tasarım temelidir.

- **Amaç:** kullanıcının Ege’yi tanıması ve sevmesi; puan değil bağ.
- **Mekanik:** gerçek kampüste keşif (opsiyonel), demo modu, anı defteri, rozetler.
- **Sunucu yok:** kimlik, arkadaşlık, hediyeler ve anı paylaşımı cihazlar arası kod/QR paketleriyle.
- **Detay:** [`docs/OYUN-KONSEPTI.md`](docs/OYUN-KONSEPTI.md) · [`docs/TEKNIK-MIMARI.md`](docs/TEKNIK-MIMARI.md) · [`docs/KARARLAR.md`](docs/KARARLAR.md)

---

## Dosya haritası

```
.
├── README.md                  ← bu dosya
├── BRAND.md                   ← resmî marka kuralları + varlık envanteri
├── DESIGN.md                  ← tasarım sistemi (token + kural, ajanlar için)
├── CHANGELOG.md               ← sürüm notları
├── CONTRIBUTING.md            ← katkı ve yayın rehberi
├── SECURITY.md                ← güvenlik politikası
├── CODE_OF_CONDUCT.md         ← davranış kuralları
├── LICENSE                    ← MIT (kod)
├── NOTICE.md                  ← marka ve üçüncü taraf varlıklar
├── .github/                   ← CI, Pages, issue/PR şablonları
│
├── app/                       ← çalışan web demosu (Vite + React + MapLibre)
│   ├── README.md              ← kurulum, özellikler, test
│   ├── src/
│   └── scripts/               ← Playwright QA
│
├── docs/
│   ├── OYUN-KONSEPTI.md       ← oyun konsepti (v1.0)
│   ├── TEKNIK-MIMARI.md       ← sunucusuz teknik mimari
│   ├── KARARLAR.md            ← 30 sorunun karar günlüğü
│   ├── KOORDINAT-DENETIMI.md  ← 55 POI + kampüs alanı denetimi
│   ├── TEST-RAPORU.md         ← web + APK test sonuçları
│   └── gorseller/             ← demo ekran görüntüleri
│
├── build/
│   ├── egeyi-kesfet-v2.apk    ← kurulabilir Android demosu (v2, 1.1)
│   ├── egeyi-kesfet-demo.apk  ← eski v1 (kullanılmamalı)
│   ├── SHA256SUMS             ← APK bütünlük özeti
│   └── README.md              ← APK kurulum/derleme notları
│
├── brand/
│   ├── board.html             ← görsel brand board (tarayıcıda aç)
│   ├── logo/                  ← ana logo: PNG 1200/512/…/32, siyah, beyaz, EPS, DOC
│   ├── birimler/              ← 94 birim logosu (6 kategori) + _katalog.md
│   ├── doku/                  ← kurumsal dalga: PNG (şeffaf/lacivert/açık) + SVG
│   ├── renk/                  ← palet sayfası
│   ├── fonts/                 ← Montserrat (OFL) latin + latin-ext
│   ├── templates/             ← resmî antet, sunum, poster
│   └── kaynak/                ← kurumsal kimlik kılavuzu PDF
│
└── tokens/
    ├── tokens.css             ← CSS değişkenleri + koyu tema + font-face
    ├── tokens.json            ← aynı token’lar JSON
    └── ege-ui.css             ← başlangıç bileşenleri (buton, kart, form…)
```

---

## Ne var?

| Varlık | Adet / boyut | Nerede |
|---|---|---|
| Ana logo (PNG) | 1200, 512, 256, 192, 180, 96, 64, 32 px | `brand/logo/` |
| Ana logo (vektör/baskı) | EPS + DOC | `brand/logo/` |
| Tek renk logo | siyah + beyaz, 1200 px | `brand/logo/` |
| Uygulama ikonu | 1024 + 180 px (lacivert/açık) | `brand/logo/` |
| Birim logoları | 94 PNG | `brand/birimler/` |
| Kurumsal doku | 3887×814 şeffaf PNG + 2 zeminli + SVG | `brand/doku/` |
| Renk paleti | 2 kurumsal + 4 vurgu + 11 kademeli lacivert + 7 turkuaz | `tokens/` |
| Tipografi | Montserrat değişken (Türkçe destekli) | `brand/fonts/` |
| Şablonlar | antet, sunum, poster | `brand/templates/` |
| Kılavuz | 23 sayfa PDF | `brand/kaynak/` |

---

## Renk özeti

| Renk | HEX | CMYK | Rol |
|---|---|---|---|
| Ege Laciverti | `#242368` | 100/100/30/10 | Birincil |
| Ege Turkuazı | `#80CDEC` | 50/0/5/0 | İkincil |
| Camgöbeği | `#00B0F0` | — | Vurgu/dekor |
| Derin mavi | `#0D71D1` | — | Metin vurgusu |
| Paper | `#F5FAFD` | — | Zemin |

Tam palet: `DESIGN.md` → Colors · `tokens/tokens.css`.

---

## Önemli notlar

- **Resmî değil:** Bu kit, resmî kaynaklardan **türetilmiş** bir çalışma kitidir. Üniversitenin resmî marka kılavuzu değildir.
- **Logo onayı:** Logo ve marka kullanımı Ege Üniversitesi’nin onayına tabidir. Yayın öncesi Grafik Tasarım Birimi’ne danışın.
- **Font lisansı:** Microgramma Becker Med Extd ve Eurostile ticari fontlardır; pakette yoktur. Montserrat (OFL) ikame olarak eklenmiştir.
- **Renk farkı:** Kılavuz CMYK verir. Ekran değerleri üretime göre değişir; bu sistem logo PNG’sinden örneklenen `#242368` / `#80CDEC` çiftini referans alır.
- **Birim logoları:** 2014–2018 arşivine dayanır; güncelliğini ilgili birimden doğrulayın.

---

## Katkı

Katkılar memnuniyetle karşılanır. Kurulum, dal/commit düzeni ve sürüm
yayınlama adımları için [`CONTRIBUTING.md`](CONTRIBUTING.md) dosyasına bakın.
Hata ve öneriler için issue şablonlarını kullanabilirsiniz.

- CI: her push/PR'da tip kontrolü + üretim derlemesi
- Pages: `main` her güncellendiğinde canlı demo yeniden yayınlanır
- Güvenlik: [`SECURITY.md`](SECURITY.md) · Davranış: [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)

---

## Lisans

- **Kod:** [MIT](LICENSE) © 2026 Mert Efe Güner
- **Marka varlıkları:** `brand/` altındaki logolar, doku, şablonlar ve kılavuz
  Ege Üniversitesi'nin haklarına tabidir; MIT kapsamında değildir.
  Ayrıntı: [`NOTICE.md`](NOTICE.md)

---

## Kaynaklar

- Ege Üniversitesi Kurumsal Kimlik — <https://www.ege.edu.tr/tr-4197/kurumsal_kimlik.html>
- Kılavuz PDF — <https://www.ege.edu.tr/files/ege.edu.tr/icerik/ege_kilavuz.pdf>
- Logo Arşivi — <https://egelogo.ege.edu.tr/>
- Kurumsal Kimlik Arşivi — <https://egekurumsal.ege.edu.tr/>
