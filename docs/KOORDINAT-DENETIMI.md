# Koordinat ve Kampüs Alanı Denetimi

Tarih: **11 Aralık 2026**
Kapsam: 55 POI + kampüs oyun alanı
Sonuç: **55/55 koordinat doğrulandı; 0 zorunlu açık hata.**

---

## 1. Yöntem

- **OpenStreetMap** yerel verisi (`campus.osm`, bbox 27.20–27.25 / 38.445–38.475) node ve way/relation poligonlarıyla ayrıştırıldı.
- Her POI, adı ve konumuyla en yakın OSM nesnesine eşlendi; way'ler için alan merkezi ve poligon içi testi yapıldı.
- Şüpheli durumlarda **Nominatim**, **OSM API**, **Yandex Maps** ve resmî birim sayfaları çapraz kontrol edildi.
- Büyük/avlulu binalarda merkez avluya düşüyorsa **polylabel** (binanın en iç noktası) kullanıldı.
- Kampüs alanı, OSM'deki üniversite birimleri + hastane + yurtlar + lojmanlar + botanik + kampüs arazileri + 55 POI'nin birleşiminden **concave hull** ile üretildi.

---

## 2. Uygulanan düzeltmeler

| POI | Eski | Yeni | Fark | Gerekçe |
|---|---|---|---|---|
| **Su Ürünleri Fakültesi** | 38.457971, 27.232352 | **38.454976, 27.224542** | **757 m** | Doğudaki bina "Eski Bina"; 2014'te açılan Dekanlık Binası batıda, Deri Mühendisliği ile aynı komplekste. OSM `way/666090387`. |
| **Mühendislik Fakültesi** | 38.452400, 27.228500 | **38.453346, 27.232412** | **175 m** | OSM'de adlı fakülte poligonu yok; nokta isimsiz fakülte binası `way/777486301` içinde. Yandex fakülte POI'si 38.453151, 27.23243 ile uyumlu. |
| **Ege Üniversitesi Metro** | 38.459656, 27.228772 | **38.459601, 27.228900** | 13 m | "Kampüs" girişi `node/9035148958`; istasyon ekseni yerine yaya girişi. |
| **İİBF** | 38.456762, 27.215189 | **38.456708, 27.215085** | 10.9 m | Polylabel: avlu yerine bina içi. |
| **Eğitim Fakültesi** | 38.459221, 27.222941 | **38.459106, 27.222998** | 13.7 m | Polylabel. |
| **Su Ürünleri (dekanlık binası)** | 38.454976, 27.224542 | **38.454837, 27.224911** | 35.7 m | Polylabel; batı binası doğru, nokta bina içinde. |
| **Hemşirelik Fakültesi** | 38.454601, 27.216356 | **38.454204, 27.216407** | 44.4 m | Polylabel; avlu yerine bina içi. |
| **Ege Yurtları** | 38.452395, 27.215012 | aynı | 0 m | Konum doğru; isim **"Egeyurt Öğrenci Yurdu"** olarak düzeltildi (özel yurt). |

### Doğru ama 20 m üzeri (poligon içinde, değiştirilmedi)

| POI | Fark | Neden |
|---|---|---|
| Ege Üniversitesi Hastanesi | 48.5 m | Büyük/concave hastane poligonu; ana giriş OSM'de yok. |
| Ege Teknopark | 40.9 m | `landuse=commercial` parseli; adlı bina yok. |
| Botanik Bahçesi | 29.4 m | Bahçe poligonu; giriş kapısı OSM'de yok. |
| Kapalı Spor Salonu | 22.6 m | Salon poligonu; giriş OSM'de yok. |

---

## 3. Doğrulama

- **55/55** POI bir OSM nesnesiyle eşleşti.
- **50** POI merkeze ≤20 m.
- **4** POI >20 m ama kendi poligonunun içinde (yukarıdaki tablo).
- **1** POI (Mühendislik) adlı OSM poligonu olmayan bir binada; konum doğrulandı.
- Marker hizası: en büyük sapma **0.55 px**; zoom sırasında kayma **0 px**.
- Bina katmanı kontrolü: yalnızca `teknopark` (parsel) ve `hastane` (kompleks/avlu) binasız görünüyor; ikisi de bilinçli.

---

## 4. Kampüs oyun alanı

- **44 noktalı** kapalı poligon (`src/data/campus.ts`).
- Yaklaşık alan: **3.6 km²**.
- Sınırlar: `27.2065–27.2406` boylam, `38.4492–38.4670` enlem.
- **55 POI'nin tamamı poligon içinde.**
- Kaynak: OSM üniversite birimleri + hastane + yurtlar/lojmanlar + botanik + kampüs arazileri + POI'ler.
- **Not:** Bu resmî kadastro sınırı değil, oyun alanı sınırıdır. Kesin mülkiyet sınırı için üniversitenin Yapı İşleri biriminden veri gerekir.

---

## 5. Kaynaklar

- [OSM way/666090387 — Su Ürünleri](https://www.openstreetmap.org/way/666090387)
- [OSM way/777486301 — Mühendislik binası](https://www.openstreetmap.org/way/777486301)
- [OSM way/654172236 — Rektörlük](https://www.openstreetmap.org/way/654172236)
- [OSM node/9035148958 — Metro Kampüs girişi](https://www.openstreetmap.org/node/9035148958)
- [Ege Üniversitesi Merkez Yerleşke](https://www.ege.edu.tr/tr-8187/merkez_yerleske_haritasi.html)
- [Su Ürünleri Fakültesi](https://egefish.ege.edu.tr/)
- [Ziraat Fakültesi](https://agr.ege.edu.tr/)
