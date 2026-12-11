# Ege Üniversitesi — Marka Kuralları ve Varlık Envanteri

Bu dosya, Ege Üniversitesi’nin **resmî kurumsal kimlik kılavuzundan** ve **resmî logo arşivinden** çıkarılan kullanım kurallarını tek yerde toplar. `DESIGN.md` uygulama/oyun için tasarım sistemi; bu dosya ise **marka gerçeği**dir: neyin resmî olduğu, neyin türetildiği ve nasıl kullanılacağı.

> **Kritik:** Logo ve marka kullanımı Ege Üniversitesi’nin onayına tabidir. Bu paket bir öğrenci/proje çalışması için hazırlanmıştır; ticari veya resmî bir yayın öncesi Grafik Tasarım Birimi’nden izin alın.

---

## 1. Kaynaklar

| Kaynak | Adres | Ne veriyor |
|---|---|---|
| Kurumsal Kimlik Kılavuzu (PDF, 23 sayfa, 2018) | <https://www.ege.edu.tr/files/ege.edu.tr/icerik/ege_kilavuz.pdf> | Logo, renk (CMYK), font, doku, şablon ölçüleri |
| Kurumsal Kimlik sayfası | <https://www.ege.edu.tr/tr-4197/kurumsal_kimlik.html> | Kılavuzun tanıtımı |
| Logo Arşivi | <https://egelogo.ege.edu.tr/> | Tüm birim logoları (PNG/Word/vektörel) |
| Kurumsal Kimlik arşivi | <https://egekurumsal.ege.edu.tr/> | Antet, sunum, poster şablonları |
| Canlı site | <https://www.ege.edu.tr/> | Web’de fiilen kullanılan renkler |

Yerel kopyalar: `brand/kaynak/` ve `brand/templates/`.

---

## 2. Logo

### 2.1 Tek resmî logo: mühür

Ege Üniversitesi’nin logosu **yuvarlak mühürdür**:

- Dış halkada “EGE ÜNİVERSİTESİ” yazısı.
- Merkezde dalgaların arasından çıkan küçük **“e”**.
- Altta **1955** (kuruluş yılı).
- Lacivert halka + beyaz zemin + turkuaz dalgalar.

**Yatay, dikey veya metinli ikinci bir resmî logo yoktur.** Uygulamada “logo + Ege Üniversitesi” yazısı gerekiyorsa mühür ayrı, yazı ayrı eleman olarak kurulur; aralarında en az logo yüksekliğinin 1/4’ü kadar boşluk bırakılır.

### 2.2 Kılavuzun getirdiği kesin kurallar

Kılavuz “Logonun Yanlış Kullanımı” sayfasında şunları söyler:

- **Renk değiştirilemez.**
- **Logo içerisindeki dalga biçimleri deforme edilemez.**
- **İçerisindeki yazı tipinde değişiklik yapılamaz.**
- **Kabartma gibi stiller kullanılamaz.**

Ayrıca:

> “Ege Üniversitesi logosu adı altında internet üzerinde yer alan logolar kullanılamaz. `www.egelogo.ege.edu.tr` adresinde yer alan logolar güncel ve kullanım formatlarına uygun olarak hazırlanmıştır.”

Yani **logo yalnızca resmî arşivden** alınır. Google görsellerden, eski sunumlardan veya üçüncü taraf sitelerden indirilen logolar kullanılmaz.

### 2.3 Tek renk kullanım

Kılavuz tek renk için iki sürüm gösterir:

- **Siyah tek renk:** açık zeminlerde, baskı/gravür işlerinde.
- **Beyaz tek renk:** koyu zeminlerde.

Bu pakette:

- `brand/logo/ege-logo-siyah-1200.png` — resmî renkli PNG’den üretildi (dalga ve halka siyah).
- `brand/logo/ege-logo-beyaz-1200.png` — aynı çizimden üretilen beyaz/negatif sürüm.

> Bu iki dosya **resmî arşivde ayrıca yoktur**; resmî çizimden türetilmiştir. Mümkünse tek renk baskı için Grafik Tasarım Birimi’nden orijinal vektörü isteyin.

### 2.4 Boş alan ve minimum boyut (öneri)

Kılavuzda ölçü verilmediği için bu pakette şu öneriler tanımlanmıştır:

| Kural | Değer |
|---|---|
| Minimum boş alan | Logo yüksekliğinin **1/4’ü** (önerilen 1/2) |
| Dijital minimum | **24 px** |
| Baskı minimum | **15 mm** |
| Arka plan | Beyaz, `#F5FAFD`, `#242368` veya fotoğraf üzerinde beyaz hale |

24 px altında “1955” ve dalga çizgileri okunmaz; bu boyutun altına inmeyin.

### 2.5 Fotoğraf üzerinde

Kılavuz, logoyu fotoğraf üzerinde **beyaz bir hale/arka plan** ile gösterir. Bu nedenle:

- Fotoğrafın üzerine doğrudan şeffaf logo bindirmeyin.
- Logonun arkasına beyaz daire veya yumuşak beyaz glow koyun.
- Fotoğraf çok hareketliyse lacivert overlay + beyaz tek renk kullanın.

---

## 3. Renkler

### 3.1 Resmî değerler

| Renk | CMYK | HEX (ekran) | Not |
|---|---|---|---|
| **Ege Laciverti** | C100 M100 Y30 K10 | `#242368` | Logo çekirdeği; resmî tek renk değeri |
| **Ege Turkuazı** | C50 M0 Y5 K0 | `#80CDEC` | Logo dalgaları; resmî ikinci renk |

Kılavuz, her iki rengin **%100’den %10’a kadar tonlarını** kullanıma açmıştır (renk separasyonu sayfası). Yani ton üretmek serbesttir; yeni bir ana renk eklemek değil.

### 3.2 Uygulamada ölçülen varyantlar

Aynı marka farklı üretimlerde farklı ekran değerleri veriyor:

| Kaynak | Lacivert | Turkuaz | Açıklama |
|---|---|---|---|
| Resmî logo PNG (1200 px) | `#242368` | `#80CDEC` | Bu sistemin referansı |
| Kılavuz PDF (baskı render) | `#2C2D6C` | `#80D5ED` | CMYK’nın ICC karşılığı |
| Resmî EPS (Ghostscript) | `#2A2E6C` | `#6ECDEC` | Vektör render |
| ege.edu.tr web | `#0E2D6D` | `#80D4F5` | Web header |
| Resmî sunum şablonu | `#203864` | `#00B0F0` | Metin + vurgu |

**Karar:** Dijital üründe tek bir lacivert kullanın. Bu sistem `#242368`’i seçer; `#0E2D6D` ve `#203864` yalnızca “referans varyant” olarak token’larda durur. Baskıda CMYK zorunludur; HEX baskı için kullanılmaz.

### 3.3 Kullanım oranı

- Lacivert: metin, header, birincil buton, koyu zemin.
- Turkuaz: yüzey, doku, grafik, ikincil vurgu.
- Camgöbeği (`#00B0F0`): yalnızca büyük başlık/dekor/odak; küçük metin değil.
- Beyaz/paper: nefes alanı.

Turkuaz üzerine **lacivert** metin; lacivert üzerine **beyaz** metin. Tersini yapmayın.

---

## 4. Tipografi

| Rol | Font | Kullanım |
|---|---|---|
| Ana | **Microgramma Becker Med Extd** | Başlık, logo çevresi, kurumsal metin |
| Yardımcı | **Eurostile** | Gövde, tablo, uzun metin |

Kılavuzun cümlesi: “Bu font ailesi dışında bir font kullanılmayarak Ege Üniversitesi’nin ciddiyeti ve kararlılığı göz önünde bulundurulmalıdır.”

Dijital karşılık:

- Lisanslı font varsa: `Microgramma Becker Med Extd`, sonra `Eurostile`.
- Yoksa: **Montserrat** (OFL, Türkçe destekli, geometrik/geniş karakter).
- Üçüncü bir dekoratif font, el yazısı veya serif **eklemeyin**.

Ölçek ve satır yükseklikleri `DESIGN.md` → Typography bölümünde.

---

## 5. Kurumsal doku

Kılavuzun tarifi:

> “Kurumsal rengimiz olan mavi rengiyle logomuzda bulunan dalga formunun bir araya getirilerek; görüldüğünde Ege Üniversitesi’ni insanlara anımsatacak bir doku yaratılmaya çalışılmıştır. Mavi ve turkuazın geçişiyle hareketli bir doku elde edilip dinamik bir üniversite düşüncesi ortaya çıkmıştır.”

Kullanım:

- Bölüm ayırıcı, hero zemini, sunum kapağı, sertifika/başarım arkası.
- Metnin arkasına koyarken lacivert overlay ekleyin.
- Dokuyu **logonun yerine** kullanmayın; logo her zaman ayrı ve okunur kalır.
- Dokudan yeni bir amblem/ikon türetmeyin.

Pakette:

- `brand/doku/kurumsal-doku.png` — şeffaf, 3887×814 (kılavuzdan 450 dpi).
- `brand/doku/kurumsal-doku-lacivert.png` — lacivert zeminli, 2000 px.
- `brand/doku/kurumsal-doku-acik.png` — açık zeminli, 2000 px.
- `brand/doku/dalga.svg` — ölçeklenebilir dalga ayırıcı (yeniden çizim).

---

## 6. Uygulama / oyun bağlamında marka

### 6.1 İsim ve atıf

- Uygulama adı: “Ege’yi Keşfet” gibi bir isim kullanılıyorsa alt başlıkta “Ege Üniversitesi” geçebilir.
- Zorunlu atıf: hakkında/ayarlar ekranında “Ege Üniversitesi kurumsal kimliğinden yararlanılmıştır” + kılavuz linki.
- Üniversitenin resmî uygulaması olduğu izlenimini **vermeyin**; onay alınmadan “resmî” ibaresi kullanmayın.

### 6.2 Uygulama ikonu

- Mühür ortada, kırpılmadan, döndürülmeden.
- Zemin: lacivert gradyan veya beyaz.
- Köşe yarıçapı 22–26 px (iOS/Android maskeleri için güvenli alan).
- Mührü “e”ye indirgemeyin; küçük boyutta da mühür kalır.

### 6.3 Oyun içi kullanım

- Mührü başarım/sertifika/“keşif tamamlandı” anlarında kullanın.
- Günlük görev ekranlarında logoyu tekrarlamayın; dalga + tipografi yeterli.
- Maskot/illüstrasyon serbesttir ama mühürden türetilmiş gibi görünmemeli; ayrı bir çizim dili kullanın.
- Birim logoları (fakülte/MYO/UAM) kartlarda beyaz zeminde gösterilir; renkli zemin üzerinde kullanmayın.

### 6.4 Yapma listesi

- Logoyu renklendirme, gradyanla doldurma, gölge/kabartma ekleme.
- Dalga formlarını germe, kırpma, döndürme.
- “1955”i silme veya yerini değiştirme.
- Logoyu daire dışında bir çerçeveye oturtma (kare, altıgen, rozet).
- Turkuaz üzerine beyaz küçük metin.
- Mührü maskot yapma, göz/ağız ekleme.
- Üçüncü bir font ekleme.

---

## 7. Varlık envanteri

### 7.1 Ana logo — `brand/logo/`

| Dosya | Boyut | Açıklama |
|---|---|---|
| `ege-logo.png` → `ege-logo-1200.png` | 1200×1200 | Tam renk, şeffaf PNG (resmî) |
| `ege-logo-512.png` | 512 | Web/uygulama |
| `ege-logo-256.png` | 256 | Web |
| `ege-logo-192.png` | 192 | PWA |
| `ege-logo-180.png` | 180 | Apple touch |
| `ege-logo-96.png` | 96 | Küçük |
| `ege-logo-64.png` | 64 | Favicon |
| `ege-logo-32.png` | 32 | Favicon |
| `ege-logo-siyah-1200.png` | 1200 | Tek renk siyah (türetildi) |
| `ege-logo-beyaz-1200.png` | 1200 | Tek renk beyaz (türetildi) |
| `ege-logo.eps` | vektör | Resmî EPS |
| `ege-logo.doc` | Word | Resmî Word |
| `app-icon-1024.png` | 1024 | Uygulama ikonu, lacivert (türetildi) |
| `app-icon-1024-acik.png` | 1024 | Uygulama ikonu, açık (türetildi) |
| `app-icon-180.png` | 180 | Apple touch ikonu |

### 7.2 Birim logoları — `brand/birimler/`

94 birim logosu, 6 kategori:

| Kategori | Adet | Klasör |
|---|---|---|
| Fakülteler | 17 | `fakulteler/` |
| Meslek Yüksekokulları | 11 | `myo/` |
| Yüksekokullar | 4 | `yuksekokullar/` |
| Enstitüler | 9 | `enstituler/` |
| Uygulama ve Araştırma Merkezleri | 25 | `uygulama-arastirma-merkezleri/` |
| Diğer (müze, TV, konsey, koordinatörlük…) | 28 | `diger/` |

Tam liste: [`brand/birimler/_katalog.md`](brand/birimler/_katalog.md) · makine okunur: `_manifest.json`.

> Arşiv 2014–2018 dönemine aittir. Bir birim kapatıldıysa/yeniden adlandırıldıysa logosu güncel olmayabilir.

### 7.3 Doku ve şablonlar

| Dosya | Açıklama |
|---|---|
| `brand/doku/kurumsal-doku.png` | Şeffaf dalga dokusu (3887×814) |
| `brand/doku/kurumsal-doku-lacivert.png` | Lacivert zeminli |
| `brand/doku/kurumsal-doku-acik.png` | Açık zeminli |
| `brand/doku/dalga.svg` | SVG dalga ayırıcı |
| `brand/templates/antet.doc` | Resmî antet |
| `brand/templates/sunum.ppt` | Resmî sunum şablonu |
| `brand/templates/poster.zip` | Resmî poster şablonları |
| `brand/kaynak/ege-kurumsal-kimlik-kilavuzu.pdf` | 23 sayfalık kılavuz |

### 7.4 Fontlar — `brand/fonts/`

| Dosya | Lisans | Not |
|---|---|---|
| `montserrat-var-latin.woff2` | OFL | Latin |
| `montserrat-var-latin-ext.woff2` | OFL | Türkçe karakterler (ğ, ş, İ…) |

Microgramma ve Eurostile **pakette yoktur** (ticari lisans). Projede lisans varsa `--font-sans` yığınına ekleyin.

---

## 8. Renk doğrulama tablosu

| Kullanım | Ön plan | Arka plan | Oran | Sonuç |
|---|---|---|---|---|
| Gövde metni | `#101433` | `#FFFFFF` | 18.0:1 | ✅ |
| Başlık | `#242368` | `#FFFFFF` | 13.9:1 | ✅ |
| Lacivert buton | `#FFFFFF` | `#242368` | 13.9:1 | ✅ |
| İkincil metin | `#5C6B8A` | `#FFFFFF` | 5.4:1 | ✅ |
| Turkuaz çip | `#1F1E58` | `#ECF8FC` | 12.9:1 | ✅ |
| Camgöbeği vurgu metni | `#0D71D1` | `#FFFFFF` | 4.9:1 | ✅ |
| Beyaz / camgöbeği | `#FFFFFF` | `#00B0F0` | 2.5:1 | ❌ |
| Beyaz / turkuaz | `#FFFFFF` | `#80CDEC` | 1.8:1 | ❌ |
| Koyu tema metni | `#ECF8FC` | `#0E0E2A` | 17.4:1 | ✅ |
| Koyu tema birincil | `#51D6F7` | `#0E0E2A` | 11.0:1 | ✅ |

---

## 9. Hızlı kontrol listesi

Bir ekranı yayına almadan önce:

- [ ] Logo resmî dosyadan mı, oranı korunmuş mu?
- [ ] Logo çevresinde yeterli boşluk var mı?
- [ ] Zemin ile logo kontrastı doğru sürümle sağlanmış mı?
- [ ] Yalnızca lacivert + turkuaz + nötrler mi kullanılıyor?
- [ ] Camgöbeği üzerinde beyaz küçük metin var mı? (olmamalı)
- [ ] Font ailesi tek mi?
- [ ] Dalga dokusu metni okunmaz yapmıyor mu?
- [ ] Odak halkası görünür mü?
- [ ] Dokunma hedefleri ≥ 44 px mi?
- [ ] `prefers-reduced-motion` çalışıyor mu?

---

*Son güncelleme: 10 Aralık 2026 · Kaynak kılavuz: 2018*
