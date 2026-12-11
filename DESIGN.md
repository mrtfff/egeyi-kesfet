---
version: 1.0
name: Ege Üniversitesi-design-system
description: >-
  Ege Üniversitesi kurumsal kimliğinden (2018 kılavuzu + resmî logo arşivi)
  türetilmiş, uygulama ve oyun projeleri için tasarım sistemi. Karakter;
  derin lacivert bir mühür, dalga dokusu ve turkuaz geçişlerle kurulur.
  Arayüz ciddi ve kurumsal kalır; hareket, doku ve oyun katmanı bu ciddiyeti
  bozmadan canlılık katar. Logonun kendisi değiştirilemez.

colors:
  # --- Kurumsal çekirdek (resmî CMYK'dan örneklendi) ---
  primary: "#242368"
  primary-deep: "#141339"
  primary-soft: "#3A3977"
  brand-navy: "#242368"
  brand-navy-deep: "#0E0E2A"
  brand-navy-web: "#0E2D6D"
  brand-navy-ink: "#203864"
  brand-turquoise: "#80CDEC"
  brand-turquoise-deep: "#3FA9D9"
  brand-cyan: "#00B0F0"
  brand-cyan-bright: "#51D6F7"
  brand-cyan-deep: "#0D71D1"

  # --- Skalalar ---
  navy-950: "#0E0E2A"
  navy-900: "#141339"
  navy-800: "#191849"
  navy-700: "#1F1E58"
  navy-600: "#242368"
  navy-500: "#3A3977"
  navy-400: "#545389"
  navy-300: "#7C7BA4"
  navy-200: "#A7A7C3"
  navy-100: "#D3D3E1"
  navy-50: "#EDECF5"

  turquoise-700: "#3FA9D9"
  turquoise-600: "#5FBEE6"
  turquoise-500: "#80CDEC"
  turquoise-400: "#A0DAF1"
  turquoise-300: "#B9E4F5"
  turquoise-200: "#D9F0F9"
  turquoise-100: "#ECF8FC"

  cyan-600: "#0D71D1"
  cyan-500: "#00B0F0"
  cyan-400: "#51D6F7"

  # --- Nötr ---
  canvas: "#F5FAFD"
  surface: "#FFFFFF"
  surface-soft: "#EAF3F8"
  line: "#D8E3EC"
  ink: "#101433"
  slate: "#5C6B8A"
  muted: "#7B8AA6"

  # --- Anlamsal ---
  success: "#147A4F"
  warning: "#9A5B00"
  error: "#C62828"
  info: "#0D71D1"

  # --- Roller ---
  on-primary: "#FFFFFF"
  on-dark: "#ECF8FC"
  on-dark-muted: "#A7A7C3"
  focus: "#00B0F0"

typography:
  family-sans: "Microgramma Becker Med Extd, Eurostile, Ege Sans, Montserrat, Segoe UI, system-ui, sans-serif"
  family-mono: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"

  display-xl:
    fontFamily: Ege Sans
    fontSize: 64px
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: -0.02em
  display-lg:
    fontFamily: Ege Sans
    fontSize: 48px
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: -0.02em
  heading-1:
    fontFamily: Ege Sans
    fontSize: 38px
    fontWeight: 700
    lineHeight: 1.10
    letterSpacing: -0.015em
  heading-2:
    fontFamily: Ege Sans
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.01em
  heading-3:
    fontFamily: Ege Sans
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.20
  heading-4:
    fontFamily: Ege Sans
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.25
  body-lg:
    fontFamily: Ege Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: Ege Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.60
  body-sm:
    fontFamily: Ege Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.50
  caption:
    fontFamily: Ege Sans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.40
  overline:
    fontFamily: Ege Sans
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.20
    letterSpacing: 0.12em
  button:
    fontFamily: Ege Sans
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.20
    letterSpacing: 0.01em

rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  "2xl": 28px
  pill: 999px

spacing:
  base: 4px
  scale: [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96]

components:
  button-primary:
    background: "{colors.primary}"
    color: "{colors.on-primary}"
    radius: "{rounded.pill}"
    height: 44px
    paddingX: 24px
    font: "{typography.button}"
  button-ghost:
    background: transparent
    color: "{colors.primary}"
    border: "1.5px solid {colors.line}"
    radius: "{rounded.pill}"
  button-accent:
    background: "{colors.cyan-600}"
    color: "#FFFFFF"
    radius: "{rounded.pill}"
  card:
    background: "{colors.surface}"
    border: "1px solid {colors.line}"
    radius: "{rounded.xl}"
    padding: 24px
    shadow: "0 4px 12px rgba(18,20,58,0.08)"
  card-tint:
    background: "{colors.turquoise-100}"
    border: "1px solid {colors.turquoise-300}"
    radius: "{rounded.xl}"
  chip:
    background: "{colors.turquoise-100}"
    color: "{colors.navy-700}"
    radius: "{rounded.pill}"
    padding: "8px 16px"
    font: 14/600
  badge:
    background: "{colors.primary}"
    color: "{colors.on-primary}"
    radius: "{rounded.pill}"
    padding: "2px 12px"
    font: "12px/700, +0.04em"
  input:
    background: "{colors.surface}"
    border: "1.5px solid {colors.line}"
    radius: "{rounded.md}"
    height: 44px
    focus: "border {colors.focus} + 3px rgba(0,176,240,.35) ring"
  app-icon:
    size: 1024px
    radius: 26px
    background: "linear-gradient(160deg, #242368, #0E0E2A 70%)"
  wave-divider:
    asset: "brand/doku/dalga.svg"
    height: "clamp(90px, 16vw, 220px)"
    fill: "gradient #0D71D1 → #51D6F7 → #80CDEC"
  focus-ring:
    outline: "3px solid {colors.focus}"
    offset: 2px
---

# Ege Üniversitesi Tasarım Sistemi

## Overview

Ege Üniversitesi’nin görsel kimliği tek bir güçlü nesneye dayanır: **yuvarlak mühür**. Dış halkada “Ege Üniversitesi”, merkezde dalgaların içinden çıkan küçük **“e”** ve altta **1955**. Mühür, kurumun hem ciddiyetini hem de Ege/İzmir kimliğini taşır.

Bu sistem, o mühürden türetilmiş bir **uygulama ve oyun** dilidir:

- **Zemin ve otorite:** derin lacivert (`#242368`).
- **Hareket ve su:** turkuaz–camgöbeği geçişleri (`#80CDEC` → `#00B0F0` → `#51D6F7`).
- **Doku:** logodaki dalganın çoğaltılmasıyla oluşan kurumsal dalga şeritleri.
- **Tipografi:** geniş, geometrik, teknik bir sans (Microgramma/Eurostile; dijital ikame Montserrat).
- **Ton:** kurumsal ama davetkâr; öğrenciye “keşif” hissi veren, resmiyetten kopmayan bir anlatım.

Sistem iki katmandan oluşur:

1. **Sabit katman (marka):** logo, iki kurumsal renk, font ailesi, dalga dokusu. Değiştirilemez.
2. **Serbest katman (ürün):** bileşenler, yerleşim, illüstrasyon, oyun mekanikleri, mikro animasyonlar. Token’lara bağlı kaldığı sürece özgür.

> Bu dosya resmî bir kılavuz değildir; Ege Üniversitesi’nin yayımladığı kurumsal kimlik kılavuzu ve logo arşivinden **türetilmiş** bir tasarım sistemidir. Logo ve marka kullanımı üniversitenin onayına tabidir.

## Marka Özü

**Konum:** İzmir, Ege Bölgesi’nin ilk üniversitesi (1955).
**Sembol:** liman kenti İzmir’i ve Ege Denizi’ni hatırlatan dalga çizgileri; merkezde “e”.
**Karakter:** köklü, sakin, güvenilir; ama “sürekli gelişen, vizyonu geniş, ilklere imza atan” bir kurum.
**Storytelling çekirdeği:** *keşif*. Uygulamanın adı “Ege’yi keşfet” ise marka dili de bir keşif rotası gibi çalışmalı: harita, durak, ipucu, keşif, koleksiyon.

Bu nedenle arayüzde:

- **Mühür** = kimlik ve otorite. Her ekranda tekrar etmek yerine giriş, hakkında ve sertifika/başarım ekranlarında kullanın.
- **Dalga** = geçiş ve akış. Bölüm ayırıcı, ilerleme, harita su kenarı.
- **“e” monogramı** = küçük, tek başına kullanılmayan bir motif; logonun içinden alınıp yeni amblem yapılmaz.
- **1955** = kök ve güven; “o zamandan beri” anlatımında metin olarak kullanılabilir.

## Colors

### Kurumsal iki renk

| Rol | Ad | CMYK (resmî) | HEX (ekran) | Kullanım |
|---|---|---|---|---|
| Birincil | Ege Laciverti | C100 M100 Y30 K10 | `#242368` | Metin, header, birincil buton, koyu zemin |
| İkincil | Ege Turkuazı | C50 M0 Y5 K0 | `#80CDEC` | Yüzey, dalga, grafik vurgu |
| Vurgu | Camgöbeği | — | `#00B0F0` | Büyük başlık, dekor, odak halkası |
| Metin vurgu | Derin mavi | — | `#0D71D1` | Beyaz zeminde güvenli bağlantı/aksiyon |

Kılavuz yalnızca ilk iki rengi tanımlar. Camgöbeği ve derin mavi, resmî şablonlarda (sunum, poster, antet) fiilen kullanılan yardımcı tonlardır; bu sistemde **vurgu** rolüne sabitlenmiştir. Yeni bir kurumsal renk icat etmeyin.

### Renk kullanım oranı

Bir ekranda yaklaşık:

- **%65–75** beyaz / paper / mist (nötr)
- **%15–25** lacivert (metin, header, buton)
- **%5–10** turkuaz + camgöbeği (vurgu, doku, ilerleme)

Turkuazı geniş alanlarda kullanmak markayı taşır; camgöbeğini geniş alana yaymak ekranı “kurumsal sunum” havasına sokar. Oyun ekranlarında camgöbeği artabilir, ama metin kontrastı korunmalıdır.

### Kontrast kuralları

| Kombinasyon | Oran | Karar |
|---|---|---|
| `#242368` metin / beyaz | 13.9:1 | ✅ gövde metni |
| `#5C6B8A` metin / beyaz | 5.4:1 | ✅ ikincil metin |
| `#242368` / `#80CDEC` | 7.8:1 | ✅ turkuaz üzerine lacivert metin |
| `#FFFFFF` / `#00B0F0` | 2.5:1 | ❌ küçük metin |
| `#00B0F0` metin / beyaz | 2.5:1 | ❌ gövde metni; sadece dekor |
| `#51D6F7` / `#0E0E2A` | 11.0:1 | ✅ koyu temada birincil |
| `#7B8AA6` metin / beyaz | 3.5:1 | ⚠️ yalnızca büyük/ikincil meta |

Turkuaz ve camgöbeği **dolgu** olarak güvenlidir; üzerlerine lacivert metin koyun. Beyaz metin gerekiyorsa zemini `#0D71D1` veya lacivert yapın.

### Koyu tema

- Zemin `#0E0E2A`, yüzey `#141339`, yükseltilmiş yüzey `#191849`.
- Metin `#ECF8FC`, ikincil `#A7A7C3`.
- Birincil eylem `#51D6F7` + lacivert metin (`#0E0E2A`).
- Kenarlık `rgba(255,255,255,0.14)`; gölge yerine doku ve ince çizgi.

## Typography

### Fontlar

| Rol | Resmî font | Dijital ikame | Not |
|---|---|---|---|
| Ana | Microgramma Becker Med Extd | Montserrat 400–800 | Geniş, geometrik, teknik |
| Yardımcı | Eurostile | Montserrat 400–600 | Ana fontla aynı karakter |

Kılavuz: “Bu font ailesi dışında bir font kullanılmayarak Ege Üniversitesi’nin ciddiyeti ve kararlılığı göz önünde bulundurulmalıdır.” Bu nedenle üçüncü bir dekoratif font **eklemeyin**. El yazısı, script, serif veya pixel font kullanmayın.

Montserrat ticari fontların birebir kopyası değildir; yalnızca lisanslı font yoksa kullanılacak en yakın açık kaynak ikamedir. Projede Microgramma/Eurostile lisansı varsa `--font-sans` yığınında otomatik olarak önce gelir.

### Ölçek

| Token | px | Ağırlık | Satır | Kullanım |
|---|---|---|---|---|
| display-xl | 64 | 800 | 1.05 | Hero, oyun başlığı |
| display-lg | 48 | 800 | 1.05 | Bölüm açılışı |
| h1 | 38 | 700 | 1.10 | Sayfa başlığı |
| h2 | 30 | 700 | 1.15 | Bölüm başlığı |
| h3 | 24 | 700 | 1.20 | Kart başlığı |
| h4 | 20 | 600 | 1.25 | Alt başlık |
| body-lg | 18 | 400 | 1.55 | Giriş paragrafı |
| body | 16 | 400 | 1.60 | Varsayılan metin |
| body-sm | 14 | 400 | 1.50 | Yardımcı metin |
| caption | 12 | 500 | 1.40 | Etiket, meta |
| overline | 12 | 700 | 1.20 · +0.12em | Bölüm etiketi, rozet |

Başlıklarda `text-wrap: balance`, paragraflarda `text-wrap: pretty` kullanın. Uzun Türkçe kelimelerde `hyphens: auto` yalnızca dar ekranlarda açılır.

### Ses ve ton

- Kısa cümle, aktif fiil, öğrenciye “siz” değil **“sen”** (oyun/uygulama bağlamında) veya nötr “siz” (resmî bilgi ekranlarında). Aynı akış içinde karıştırmayın.
- Başlık: en fazla 6 kelime. Alt metin: tek cümlede ne yapılacağını söyleyin.
- Kurumsal bilgi ekranlarında resmî terminoloji (fakülte, enstitü, MYO, UAM) korunur; oyun içi metinlerde sadeleştirilir.
- Ünlem ve emojiyi ölçülü kullanın; başarım/ödül anlarında 1 emoji yeterli.

## Layout

- **Taban ızgara:** 4 px. Boşluklar `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`.
- **Konteyner:** 640 / 880 / 1120 / 1280 px; yatay boşluk 24 px (mobilde 16–20 px).
- **Header:** 72 px; mobilde 56–64 px. Logo 32–40 px.
- **Dokunma hedefi:** en az 44×44 px (oyun içi butonlarda 48 px).
- **Metin genişliği:** 60–72 karakter. Uzun bilgi metinlerini iki kolona bölmeyin.
- **Ekran başına tek odak:** bir birincil eylem. Oyun ekranlarında “keşfet” her zaman en görünür eylem olmalı.

## Elevation & Depth

Gölgeler lacivert tonlu ve yumuşaktır; siyah gölge kullanılmaz.

| Token | Değer | Kullanım |
|---|---|---|
| xs | `0 1px 2px rgba(18,20,58,.06)` | Ayırıcı, chip |
| sm | `0 1px 2px … , 0 2px 6px …` | Kart (varsayılan) |
| md | `0 4px 12px …` | Yüzen kart, dropdown |
| lg | `0 12px 32px …` | Modal, hero kartı |
| xl | `0 24px 64px …` | Tam ekran diyalog |
| focus | `0 0 0 3px rgba(0,176,240,.35)` | Odak halkası |

Derinlik için gölgeye alternatif: **dalga dokusu** ve **turkuaz yüzey**. Oyun ekranlarında katmanları ayırmak için gölge yerine renk bloğu tercih edin.

## Shapes

- **Mühür = daire.** Yuvarlak form markanın imzasıdır.
- Kartlar 16–20 px, modallar 24–28 px, butonlar ve çipler tam yuvarlak (`pill`).
- Görsel çerçeveleri 16 px; harita pinleri damla/daire; ilerleme çubukları tam yuvarlak.
- Keskin 0 px köşe kullanmayın; marka “sert” değil “akışkan”dır.
- Dalga SVG’si organik kenar olarak kullanılabilir; düz çizgiyle karıştırmayın.

## Motion

| Token | Süre | Kullanım |
|---|---|---|
| fast | 120 ms | Hover, basma |
| base | 200 ms | Menü, chip, renk geçişi |
| slow | 320 ms | Kart açılışı, modal |
| ambient | 6–12 sn | Dalga kayması, arka plan |

- Varsayılan eğri: `cubic-bezier(.2,.7,.2,1)`; girişlerde `cubic-bezier(.16,1,.3,1)`.
- Dalga animasyonu **yatay ve çok yavaş** olmalı (6 sn+), asla nabız gibi hızlanmamalı.
- Aynı anda 2’den fazla hareketli öğe olmasın.
- `prefers-reduced-motion: reduce` → tüm süreler 0; dalga statik kalsın.
- Ödül/keşif anında tek bir “dealt moment”: mühür halkası bir kez döner veya dalga bir kez parlar; sürekli döngü yok.

## Components

### Butonlar

- **Birincil:** lacivert zemin, beyaz metin, pill. Ekran başına 1 adet.
- **İkincil (ghost):** şeffaf zemin, lacivert metin, 1.5 px kenarlık.
- **Vurgu:** `#0D71D1` zemin + beyaz metin (kontrast 4.9:1). `#00B0F0` zemin + beyaz metin **kullanmayın**.
- Yükseklik 44 px; oyun içi 48–56 px. İkon + metin arası 8 px.
- Basma: 1 px aşağı; hover: bir ton koyu; focus: 3 px camgöbeği halka.

### Kartlar

- Beyaz yüzey, 1 px `#D8E3EC`, 20 px yarıçap, `shadow-sm`.
- Başlık `h3` (24/700), gövde `body-sm` `slate`.
- Vurgu kartı: `turquoise-100` zemin + `turquoise-300` kenarlık.
- Koyu kart: lacivert zemin + `#D3D3E1` metin; gölge yerine doku.

### Form

- Etiket üstte, `overline` veya `caption`, lacivert.
- Girdi 44 px, 12 px yarıçap, 1.5 px kenarlık; odakta camgöbeği kenarlık + halka.
- Hata: kenarlık `#C62828` + ikon + metin. Yalnızca kırmızı renkle anlatmayın.
- Yardımcı metin `#5C6B8A`; placeholder `#7B8AA6`.

### Rozet ve çip

- Rozet: lacivert zemin, beyaz, 12/700, `+0.04em`. “YENİ”, “GÖREV 03”.
- Çip: `turquoise-100` zemin, `navy-700` metin, pill. Filtre ve kategori için.

### Uygulama ikonu

- 1024×1024, 26 px köşe yarıçapı, lacivert gradyan zemin, mühür ortada.
- Mührü kırpmayın, döndürmeyin, üzerine rota/rozet çizmeyin.
- Küçük boyutta (32 px) mühür detayı kaybolsa bile mühür kullanılır; “e”ye indirgemek resmî değildir.

### Dalga ayırıcı

- `brand/doku/dalga.svg` veya `brand/doku/kurumsal-doku.png`.
- Yükseklik `clamp(90px, 16vw, 220px)`; bölüm geçişlerinde tam genişlik.
- Üzerine metin koyacaksanız koyu lacivert overlay (%20–35) ekleyin.

## Game/App Patterns

- **Harita:** açık `paper` zemin, lacivert yol çizgileri, turkuaz su kenarı, camgöbeği aktif pin. Pinler 44 px dokunma alanı.
- **Keşif/ilerleme:** yuvarlak uçlu çubuk, `#0D71D1 → #51D6F7` gradyan; tamamlanınca mühür halkası bir kez parlar.
- **Koleksiyon:** kart ızgarası 2/3/4 kolon; her kartta birim logosu (beyaz zeminde), ad, kategori çipi.
- **Soru/quiz:** doğru → `success` + ✓, yanlış → `danger` + açıklama. Renk tek başına yetmez.
- **Başarım:** lacivert tam ekran, ortada mühür, altında “1955’ten beri” gibi tek satır bağlam.
- **Ses:** su ve keşif temalı, kısa; marka müziği yok. Ses kapalıyken tüm akış çalışmalı.
- **Maskot:** serbest, ama mühürden türetilmiş gibi görünmemeli; ayrı illüstrasyon dili kullanın.

## Accessibility

- Gövde metni en az 4.5:1, büyük metin 3:1.
- Odak halkası her zaman görünür; `outline: none` tek başına kullanılmaz.
- Dokunma hedefi ≥ 44 px; oyun içi ≥ 48 px.
- Renk körlüğü: doğru/yanlış, kategori ve durum bilgisini ikon + metinle destekleyin.
- Hareket: `prefers-reduced-motion` desteklenir; otomatik oynayan video/animasyon 5 sn’den uzunsa durdurma kontrolü.
- Dil: `lang="tr"`; Türkçe karakterler için font alt kümesi latin-ext yüklenir.
- Ekran okuyucu: dekoratif dalga `alt=""`, bilgi taşıyan görselde açıklama.

## Do's and Don'ts

**Yapın**

- Resmî logo dosyasını kullanın; zemin koyuysa tam renk veya beyaz tek renk sürümü seçin.
- Laciverti hiyerarşi, turkuazı yüzey/hareket için kullanın.
- Dalga dokusunu bölüm geçişlerinde ve hero’da kullanın.
- Kart/buton yarıçaplarını token’lardan alın.
- Metni kısa, tonu davetkâr tutun.

**Yapmayın**

- Logoyu renklendirmeyin, deforme etmeyin, gölge/kabartma eklemeyin, döndürmeyin.
- Logonun üzerine yazı, rozet, harita çizgisi koymayın.
- `#00B0F0` üzerine beyaz küçük metin yazmayın.
- Üçüncü bir font veya el yazısı font eklemeyin.
- Mührü maskotlaştırmayın; ayrı maskot kullanacaksanız logodan bağımsız tutun.
- Kurumsal bilgi ekranlarında argo/oyun dili kullanmayın.

## Responsive Behavior

- 0–640: tek kolon; header 56–64 px; hero 32–40 px başlık; butonlar tam genişlik.
- 641–1024: 2 kolon kart; 24 px gutter; h1 38 px.
- 1025+: 3–4 kolon; maksimum 1120–1280 px; hero 48–64 px.
- Görsellerde `aspect-ratio` kullanın; logo `width` + `height:auto` ile ölçeklenir.
- Harita ekranı yatayda kaydırılabilir; dikeyde sabit header + alt eylem çubuğu.

## Implementation

```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="tokens/ege-ui.css">

<button class="ege-btn">Keşfetmeye başla</button>
<div class="ege-wave"></div>
```

```css
.hero {
  background:
    linear-gradient(115deg, #0e0e2a 0%, #171a4e 45%, #1f2f74 100%);
  color: #ecf8fc;
}
```

Token dosyaları:

- `tokens/tokens.css` — CSS değişkenleri + font-face + koyu tema.
- `tokens/tokens.json` — aynı değerler, JSON.
- `tokens/ege-ui.css` — başlangıç bileşenleri.
- `brand/board.html` — görsel kontrol sayfası.

## Known Gaps

- **Resmî olmayan türetim:** bu dosya üniversitenin yayımladığı bir marka kılavuzu değildir. Logo kullanımı ve kurumsal başvurular için Grafik Tasarım Birimi’ne danışın.
- **Font lisansı:** Microgramma ve Eurostile ticari fontlardır; pakette yoktur. Montserrat (OFL) ikame olarak eklenmiştir.
- **Renk farkları:** kılavuz CMYK verir; ekran karşılığı kaynağa göre değişir (logo PNG `#242368`, PDF `#2C2D6C`, web `#0E2D6D`, şablon `#203864`). Bu sistem logo PNG’sini (`#242368`) referans alır. Baskıda daima CMYK kullanın.
- **Logo varyantları:** yatay/dikey resmî kilitlenme yoktur; yalnızca mühür vardır. `ege-logo-beyaz-1200.png` ve `ege-logo-siyah-1200.png` resmî dosyalardan üretilmiş tek renk sürümlerdir.
- **Boş alan ve minimum boyut:** kılavuzda ölçü verilmediği için 1/4 H boşluk ve 24 px/15 mm minimum **öneri** olarak tanımlanmıştır.
- **Birim logoları:** 2014–2018 arşivinden indirilmiştir; bazı birimlerin güncel logosu değişmiş olabilir.
