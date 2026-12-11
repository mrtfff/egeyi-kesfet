# Web Testi — Kontrol Listesi

> APK v2 derlendi (`build/egeyi-kesfet-v2.apk`); web testi hâlâ geçerli.
> Bu liste, web sürümünü test etmen için. Eski `build/egeyi-kesfet-demo.apk` v1 (27 POI, marker bug) kullanılmamalı.

## Adres

Aynı bilgisayardan:

```
http://localhost:4174   (üretim önizleme — önerilen)
http://localhost:5173   (geliştirme)
```

Telefon/başka cihazdan (aynı Wi-Fi):

```
http://<bilgisayarın-LAN-IP-adresi>:4174
```

Sunucu kapalıysa:

```bash
cd app
npm run dev
# üretim önizleme için: npm run build && npm run preview
```

---

## 1. Marker sabitleme (asıl düzeltme)

- [ ] Haritayı **yakınlaştır** (pinch/scroll) ve **uzaklaştır**.
- [ ] Pinlerin bina/kampüs noktalarında sabit kaldığını kontrol et; kayma olmamalı.
- [ ] Bir pine dokun; seçili pin halkası doğru noktada kalmalı.
- [ ] Zoom 16–18 arasında özellikle kontrol et.

Teknik doğrulama: `node scripts/qa-markers.mjs` → tüm pinlerde sapma **< 1 px**, zoom sırasında kayma **0 px**.

## 2. Kampüs alanı ve koordinatlar

- [ ] Haritadaki kesikli çizgi artık tüm kampüsü kapsıyor mu? (hastane, yurtlar, botanik, doğu yerleşkesi) — ~3.6 km², 44 noktalı konkav hull (`src/data/campus.ts`)
- [ ] Yakınlaştırınca Su Ürünleri batıdaki dekanlık binasında mı? (eski doğu binasında değil)
- [ ] Mühendislik Fakültesi doğu binaları kümesinde mi?
- [ ] Metro girişi "Kampüs" girişinde mi?
- [ ] Detay: `docs/KOORDINAT-DENETIMI.md`

## 3. Yeni mekânlar ve kategoriler

- [ ] Filtre çubuğunda yeni kategoriler görünüyor mu?
  - **Yüksekokul**
  - **Enstitü**
  - **Yurt**
  - **Ulaşım**
- [ ] Şu birimler haritada ve koleksiyonda var mı?
  - Ege Meslek Yüksekokulu
  - Emel Akın Meslek Yüksekokulu
  - Atatürk Sağlık Hizmetleri MYO
  - Moda ve Tasarım Yüksekokulu
  - Yabancı Diller Yüksekokulu
  - Güzel Sanatlar Fakültesi
  - Birgivî İslami İlimler Fakültesi
  - Fen / Sosyal / Nükleer / Türk Dünyası / Madde Bağımlılığı / Uluslararası Bilgisayar / Güneş Enerjisi enstitüleri
- [ ] Yeni yemekhane ve kafeler (2–3 Nolu Yemekhane, A-B Amfi, Eğitim & Spor, Karavan, Ziraat Satış)
- [ ] Spor alanları (Stadyum, 20 Mayıs Tesisleri, Kapalı Spor Salonu)
- [ ] Kampüs Polikliniği, 20 Mayıs Amfisi, Ege Yurtları, Metro ve Kampüs Son Durağı
- [ ] Koleksiyonda toplam **55** durak görünüyor mu?

## 4. Oyun akışı

- [ ] Bir durağı keşfet → hikâye + “biliyor muydun” + quiz.
- [ ] Doğru cevap → +70 XP, “İlk Adım” rozeti.
- [ ] Koleksiyonda keşfedilen kart görünüyor.
- [ ] Anı defterinde kayıt oluşuyor.
- [ ] Anı kartı paylaşımı (PNG) çalışıyor.
- [ ] Günlük görevler ve filtreler çalışıyor.
- [ ] Günlük görevler gün içinde sabit (`daily {date, questIds}`); aynı gün liste değişmiyor, ilerleme 1/3 → 2/3 → 3/3.
- [ ] Boş haritaya dokununca otomatik fakülte seçilmiyor; “Bir durağa dokun” paneli kalıyor, “Yakınımdaki durağı bul” en yakını açıyor.

## 5. Genel

- [ ] TR/EN geçişi.
- [ ] Açık/koyu tema.
- [ ] Sayfa yenileme sonrası ilerleme korunuyor.
- [ ] Konsol hatası yok (F12 → Console).

---

## 6. Manuel test checklist’i (11 Aralık güncel kontrolleri)

Onboarding ve boş harita:

- [ ] Takma ad zorunlu: boşken veya 1 karakterken “Başla” pasif; en az 2 karakter olunca aktif.
- [ ] Boş haritaya dokununca otomatik fakülte seçilmiyor; “Bir durağa dokun” boş paneli çıkıyor.
- [ ] “Yakınımdaki durağı bul” en yakındaki durağı açıyor.

Günlük görevler:

- [ ] Günlük görev listesi gün içinde değişmiyor (`daily {date, questIds}`).
- [ ] İlerleme 1/3 → 2/3 → 3/3 olarak ilerliyor.

Arkadaş, hediye ve anı paylaşımı (iki veya üç cihaz/tarayıcı ile):

- [ ] Arkadaş kodu: `EGE-XXXX-XXXX` koduyla karşı tarafı ekle; arkadaş listesinde görünüyor.
- [ ] QR kamera: kendi kartındaki QR’ı göster; diğer cihaz kamera ile tarıyor (kamera izni veriliyor).
- [ ] XP liderlik tablosu arkadaşları gösteriyor.
- [ ] Hediye gönder/al: 4 hediyeden birini seç (kahve, çiçek, yıldız, kitap), kod/QR üret; karşı taraf kodu yapıştırıp alsın.
- [ ] Aynı hediye ikinci kez alınamıyor; alınan hediye “Gelen hediyeler”de görünüyor.
- [ ] Anı paylaş/al: defterdeki bir anıyı kod/QR olarak gönder; karşı taraf “Anı kodu kullan” ile defterine eklesin. Önce “Herkes (açık kod)”, sonra belirli bir arkadaş seçerek dene; seçilmeyen arkadaş kodu alamamalı.
- [ ] Paylaşılan anıda “gönderen \<ad\>” etiketi görünüyor; aynı cihazda ikinci kez kullanılamaz (açık kod, her arkadaş kendi cihazında bir kez) (+15 XP).

Otomatik testler (11 Aralık 2026, web preview `http://localhost:4174`, konsol hatasız geçti):

```bash
cd app
node scripts/qa.mjs
node scripts/qa2.mjs
node scripts/qa3.mjs
node scripts/qa5.mjs
node scripts/qa-new.mjs
node scripts/qa-daily.mjs    # boş panel + görevler 1/3 → 2/3 → 3/3
node scripts/qa-friends.mjs  # iki taraf arkadaş + hediye kodu/QR + kamera önizlemesi
node scripts/qa-memory.mjs   # 170 karakter kod + “gönderen Ada” + tekrar reddi
node scripts/qa-memory-target.mjs # 3 karakter (Ada/Bora/Cem, ayrı oturumlar): hedef chip listesi ["Herkes (açık kod)", "Bora", "Cem"]; hedefe özel kod 191 karakter + QR; hedef olmayan C: 0 anı + “Geçersiz kod”; hedef B: 1 anı + “gönderen Ada”, ikinci denemede 1 anı + hata; “Herkes” koduyla C: 1 anı; konsol hataları 0
node scripts/qa-camera.mjs   # kamera izni reddi mesajı + “Kodla ekle” ile EGE-TEST-0001 arkadaş ekleme
node scripts/qa-multi.mjs    # 3 izole context (Ada/Bora/Cem): ayrı kodlar/IndexedDB, B→A hediye 231 karakter (hedef dışı C reddedildi), açık anı kodu her arkadaşın cihazında bir kez, liderlik kendi çevresiyle sınırlı, konsol hatası []
```

---

## Geri bildirim formatı

Kısaca şöyle yazabilirsin:

```
Marker: OK / sorun var (hangi nokta, hangi zoom)
Yeni mekânlar: OK / eksik (liste)
Kategori/filtre: OK / sorun
Akış: OK / sorun
Arkadaş/QR: OK / sorun
Hediye: OK / sorun
Anı paylaşımı: OK / sorun
Genel: OK / şunlar değişsin
APK: derle / tekrar web testi
```

Geri bildirimden sonra APK’yı ancak “derle” dersen alırım.
