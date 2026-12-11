# Ege’yi Keşfet — Marka Kiti, Tasarım Sistemi ve Çalışan Demo

Ege Üniversitesi için geliştirilecek uygulama/oyun projelerinde kullanılmak üzere hazırlanmış **marka varlıkları + tasarım sistemi**.

Resmî kaynaklardan (2018 kurumsal kimlik kılavuzu ve `egelogo.ege.edu.tr` arşivi) indirilen logolar, renk değerleri, fontlar ve doku; ardından uygulama/oyun bağlamı için token’lara ve kurallara dönüştürüldü.

**Çalışan demo:** `app/` altında Vite + React + MapLibre ile yazılmış, sunucusuz, 27 kampüs duraklı web prototipi.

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

```bash
cd app
npm install
npm run dev      # http://localhost:5173
```

- **Harita:** gerçek OpenStreetMap verisi, 27 duraklı Bornova kampüsü.
- **Oyun:** demo/gerçek konum, keşif kartları, quiz, günlük görev, XP, 12 rozet.
- **Anı defteri:** not + fotoğraf, paylaşılabilir 1080×1350 PNG kart.
- **Sunucusuz:** tüm veri IndexedDB’de; yedek indir/yükle.
- **TR/EN**, açık/koyu tema, prosedürel ses.

Detay ve test: [`app/README.md`](app/README.md) · Ekranlar: [`docs/gorseller/`](docs/gorseller/)

![Harita](docs/gorseller/harita.png)

### Android APK

Hazır APK: **`build/egeyi-kesfet-demo.apk`** (9,1 MB, debug imzalı)

```bash
adb install build/egeyi-kesfet-demo.apk
```

| Alan | Değer |
|---|---|
| Paket | `tr.edu.ege.kesfet` |
| Sürüm | 1.0 (1) |
| minSdk / targetSdk | 23 / 35 |
| SHA-256 | `01260f5451bc413d795cdbbe6581bf9cea913e1beaf1a2351dab7c92a72b1373` |

Test raporu: [`docs/TEST-RAPORU.md`](docs/TEST-RAPORU.md) · APK ekranları: [`docs/gorseller/`](docs/gorseller/)

![APK harita](docs/gorseller/apk-harita.png)

### Ekranlar

| Keşif kartı | Anı defteri | Paylaşım |
|---|---|---|
| ![Keşif](docs/gorseller/kesif.png) | ![Anılar](docs/gorseller/anilar.png) | ![Paylaşım](docs/gorseller/paylasim.png) |

| Masaüstü | Koyu tema | Profil |
|---|---|---|
| ![Masaüstü](docs/gorseller/masaustu.png) | ![Koyu tema](docs/gorseller/harita-koyu.png) | ![Profil](docs/gorseller/profil.png) |

---

## Oyun konsepti

Bu kit, **“Ege’yi Keşfet”** adlı konum tabanlı keşif oyununun marka ve tasarım temelidir.

- **Amaç:** kullanıcının Ege’yi tanıması ve sevmesi; puan değil bağ.
- **Mekanik:** gerçek kampüste keşif (opsiyonel), demo modu, anı defteri, rozetler.
- **Sunucu yok:** kimlik, arkadaşlık ve hediyeler cihazlar arası QR paketleriyle.
- **Detay:** [`docs/OYUN-KONSEPTI.md`](docs/OYUN-KONSEPTI.md) · [`docs/TEKNIK-MIMARI.md`](docs/TEKNIK-MIMARI.md) · [`docs/KARARLAR.md`](docs/KARARLAR.md)

---

## Dosya haritası

```
.
├── README.md                  ← bu dosya
├── BRAND.md                   ← resmî marka kuralları + varlık envanteri
├── DESIGN.md                  ← tasarım sistemi (token + kural, ajanlar için)
├── app/                       ← çalışan web demosu (Vite + React + MapLibre)
│   ├── README.md              ← kurulum, özellikler, test
│   ├── src/
│   └── scripts/               ← Playwright QA
│
├── docs/
│   ├── OYUN-KONSEPTI.md       ← oyun konsepti (v1.0)
│   ├── TEKNIK-MIMARI.md       ← sunucusuz teknik mimari
│   ├── KARARLAR.md            ← 30 sorunun karar günlüğü
│   ├── TEST-RAPORU.md         ← web + APK test sonuçları
│   └── gorseller/             ← demo ekran görüntüleri
│
├── build/
│   └── egeyi-kesfet-demo.apk  ← kurulabilir Android demosu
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

## Kaynaklar

- Ege Üniversitesi Kurumsal Kimlik — <https://www.ege.edu.tr/tr-4197/kurumsal_kimlik.html>
- Kılavuz PDF — <https://www.ege.edu.tr/files/ege.edu.tr/icerik/ege_kilavuz.pdf>
- Logo Arşivi — <https://egelogo.ege.edu.tr/>
- Kurumsal Kimlik Arşivi — <https://egekurumsal.ege.edu.tr/>
