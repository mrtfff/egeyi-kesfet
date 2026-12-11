# Ege’yi Keşfet — Oyun Konsepti

> Çalışma adı: **Ege’yi Keşfet** · Duygusal alt başlık: **“Kampüste ilklerini biriktir.”**
> Durum: konsept kilidi (v1.0) · Platform: web/PWA prototipi, sonra mobil · Sunucu: yok
> Tarih: 10 Aralık 2026

---

## 1. Tek cümle

**Ege Üniversitesi kampüsünü gerçekten gezen kullanıcının her durakta küçük bir hikâye, bir “ilk” ve bir anı biriktirdiği; puan baskısı olmayan, sunucusuz bir keşif oyunu.**

---

## 2. Vizyon ve vaat

**Vaat:** “Ege’yi tanımak, Ege’yi sevmektir.”

Oyunun amacı kullanıcıya “Ege Üniversitesi hakkında bilgi vermek” değil; **orayı kendi hayatının bir parçası gibi hissettirmek**. Bunun için üç şey yapıyoruz:

1. **Mekânı anlamlandırıyoruz.** Her bina/bahçe/kafe, kuru bir bilgi kartı değil, “burada şu olur” diyen kısa bir hikâye.
2. **İlkleri işaretliyoruz.** İlk keşif, ilk gece ziyareti, ilk arkadaşla buluşma, ilk yağmurlu gün... Bunlar kaydediliyor.
3. **Hikâyeyi dışa taşıyoruz.** Kullanıcı kendi “anı kartını” üretip paylaşabiliyor. Ege, kullanıcının anlatısına giriyor.

**Başarı tanımı (senin 1-C cevabın):** indirme değil, **“Ege’yi sevme” ölçümü**. Bunu hem davranışsal hem de kısa anketle ölçüyoruz (bkz. §5).

---

## 3. Tasarım ilkeleri

1. **Gerçek mekân, gerçek bilgi.** Uydurma bina, uydurma efsane yok. Her faktın kaynağı var (13-A).
2. **Zorlamayan keşif.** Can/enerji/süre baskısı yok; kaybetmek yok (12-A). Oyun, ders arasında 3 dakikada oynanabilir.
3. **Puan değil hafıza.** XP var ama asıl ödül “anı defteri”. Kullanıcı 3 ay sonra puana değil, biriktirdiği anılara bakmalı.
4. **Sessiz teknoloji.** Sunucu yok, konum cihazda kalır, çevrimdışı çalışır. Teknoloji kendini hissettirmemeli.
5. **Kurumsal ama sıcak.** Logo, lacivert/turkuaz, dalga ve tipografi `DESIGN.md`’ye göre; oyun katmanı bu ciddiyeti bozmadan canlı.

---

## 4. Hedef kitle ve personalar

| Persona | Kim | Ne ister | Oyunun cevabı |
|---|---|---|---|
| **Yeni Ege’li** (ana) | 18–19, birinci sınıf, kampüsü bilmiyor | Yön bulmak, ait olmak, arkadaş edinmek | Oryantasyon rotası, “bölümünü bul”, anı defteri |
| **Aday** (ikincil) | 17, lise son / kampüs ziyaretçisi | Ege’yi tanımak, karar vermek | Demo modu, kampüs turu, bölüm kartları |
| **Kampüs sakini** (uzun kuyruk) | 20–24, aktif öğrenci | Rutini renklendirmek | Günlük görevler, sezon etkinlikleri, arkadaş hediyeleri |

**Kapsam:** Bornova kampüsü (3-A). Diğer yerleşkeler ikinci faz (3-B). Kampüs dışı yok (15-A).

---

## 5. Başarı ölçümü: Ege Bağ Endeksi

Sunucu olmadığı için ölçüm **cihazda** yapılır ve kullanıcıya kişisel panel olarak gösterilir. İstenirse anonim dışa aktarım (JSON) alınabilir.

**Anket (3 soru, 1–5):**

1. “Ege Üniversitesi’ni ne kadar tanıyorum?”
2. “Kendimi Ege’nin bir parçası gibi hissediyor muyum?”
3. “Bir arkadaşıma Ege’yi anlatır mıyım?”

**Zamanlama:** ilk açılış (T0), 7. gün (T7), 30. gün (T30).

**Davranışsal göstergeler:**

| Gösterge | Hedef (prototip) |
|---|---|
| Keşfedilen mekân | 30 günde ≥ 15 |
| Oluşturulan anı | 30 günde ≥ 8 |
| D7 geri dönüş | ≥ %35 |
| Paylaşılan anı kartı | kullanıcı başına ≥ 1 |
| Arkadaş bağlantısı | ≥ 2 |
| Anket ortalaması | T30’da +0.8 puan |

> Not: Bunlar prototip hedefleri; gerçek kullanıcı verisiyle kalibre edilecek.

---

## 6. Çekirdek döngü

```
Haritada bir durak seç
        ↓
Oraya yürü  (veya demo modda “keşfet”)
        ↓
Varış: kart açılır → 1 mikro hikâye + 1 bilgi + 1 soru
        ↓
Anı defterine kaydet · XP kazan · rozet ilerler
        ↓
Yeni durak / rota / görev açılır
        ↓
İstersen anı kartını paylaş, arkadaşına hediye gönder
```

**Oturum süresi:** 3–8 dakika (1–3 durak).
**Günlük döngü:** 3 durak + 1 anı + 1 günlük görev.
**Haftalık döngü:** 1 rota + arkadaş senkronu + haftalık arkadaş tablosu.
**Sezonluk döngü:** oryantasyon / bahar şenliği / sınav dönemi.

---

## 7. Dünya ve harita

### 7.1 Harita

- **Teknoloji:** MapLibre GL JS + OpenStreetMap verisi.
- **Görsel dil:** gerçek veri, sade stil (13-A). `paper` zemin, lacivert yollar, turkuaz su, kategori renkleri.
- **Kampüs:** Bornova. Yaklaşık merkez `38.457, 27.226` (içerik ekibi kesin sınırı çizecek).
- **Bina içi:** yok (14-A). Müze/kütüphane gibi özel iç mekânlar ikinci faz (14-C); GPS içeride zayıf olduğu için “içerideyim” onayı ile açılır.

### 7.2 Mekân (POI) kategorileri

| Kategori | Örnek | MVP | Tam sürüm |
|---|---|---|---|
| Fakülte / bölüm | Mühendislik, Fen, Edebiyat | 6 | 17 |
| Kütüphane / çalışma | Merkez Kütüphane | 1 | 3 |
| Yeme–içme | kampüs kafeleri, yemekhane | 3 | 12 |
| Yeşil alan / manzara | Botanik Bahçesi, çınarlar | 2 | 8 |
| Sanat / anıt | heykeller, müzeler | 1 | 5 |
| Spor | spor salonu, havuz, sahalar | 1 | 6 |
| Yurt / yaşam | öğrenci yurtları | 1 | 4 |
| İdari / sağlık | Rektörlük, hastane | 1 | 4 |
| Ulaşım / giriş | kapılar, durak | 1 | 5 |
| **Toplam** | | **~18** | **~70** |

### 7.3 Keşif kuralları

- Varış yarıçapı: bina **35 m**, anıt/nokta **20 m**, açık alan **50 m**.
- GPS doğruluğu **> 50 m** ise “yakınındasın, onayla” seçeneği çıkar; sessizce reddetme.
- Varışta **5 saniye bekleme** (dwell) — araçla geçenin “keşfettim” demesini zorlaştırır.
- Aynı mekân tekrar ziyarette **10 XP**; ilk keşif **50 XP**. Tekrar, anı üretmeye devam eder.

### 7.4 Demo modu (16-B)

- Konum izni yoksa veya kampüs dışındaysa: harita Bornova’ya kilitlenir, kullanıcı serbestçe gezinir ve “keşfet”e basarak kart açar.
- Demo ilerlemesi **ayrı işaretlenir**; arkadaş tablosuna ve “gerçek keşif” sayacına girmez.
- Amaç: aday öğrenci ve İzmir dışındaki kullanıcı da Ege’yi tanısın.

### 7.5 Gerçek veri kuralı

- Koordinatlar: OpenStreetMap + saha doğrulaması.
- Bina adları: `ege.edu.tr` birim sayfaları.
- Her POI’nin `sources[]` alanı zorunlu.
- Efsane/dedikodu/doğrulanmamış iddia **yok**.

---

## 8. İlerleme ve ekonomi

### 8.1 XP

| Eylem | XP |
|---|---|
| İlk keşif | 50 |
| Tekrar ziyaret | 10 |
| Bilgi sorusu doğru | 20 |
| Anı oluşturma | 30 |
| Rota tamamlama | 100 |
| Arkadaşla aynı anda keşif | 40 |
| Hediye gönderme | 15 |
| Günlük görev | 60 |

### 8.2 Seviyeler

| Seviye | XP | Unvan |
|---|---|---|
| 1 | 0 | Çaylak |
| 2 | 300 | Kâşif |
| 3 | 800 | Ege’li |
| 4 | 1500 | Kampüs Rehberi |
| 5 | 2500 | Efsane |

Sayılar prototip içindir; içerik hacmi netleşince kalibre edilir.

### 8.3 Koleksiyon

- Her POI için **1 kart**: ad, kategori, kısa hikâye, “biliyor muydun”, tarih.
- Nadirlik **rastgele kutu değil**: erişim zorluğuna göre “kolay / orta / zor” (ör. kampüsün uzak köşesi, gece ziyareti).
- Koleksiyon albümü: kategoriye göre ızgara; eksikler “keşfedilmedi” siluetiyle görünür.

### 8.4 Başarısızlık yok

- Can, enerji, süre, kaybetme yok.
- Seri (streak) **kozmetik**: 7 gün üst üste gelene özel çerçeve; seri bozulunca ceza yok.
- Rekabet sadece **arkadaş çevresi** ve **haftalık**.

---

## 9. Görev sistemi

### 9.1 Görev tipleri

| Tip | Mantık | Örnek |
|---|---|---|
| **Keşif** | Belirli POI’ye git | “Merkez Kütüphane’yi keşfet” |
| **Bilgi** | Ege hakkında soru | “Ege Üniversitesi hangi yıl kuruldu?” |
| **Rota** | Sırayla 3–5 durak | “Mühendislik → Kütüphane → Botanik” |
| **Zaman** | Belirli saat/ışık | “Gün batımında Botanik Bahçesi” |
| **Sosyal** | Arkadaşla aynı yerde | “Bir arkadaşınla aynı anda keşfet” |
| **Anı** | Bağlamsal “ilk” | “Kampüste ilk kez gece yürü” |

### 9.2 Örnek görevler (MVP)

1. **İlk adım:** Rektörlük önündeki mühür alanına git, kendi fakülteni haritada bul.
2. **Bölümünü bul:** Kayıtlı olduğun fakültenin binasına git.
3. **Sessizlik:** Merkez Kütüphane’ye gir, 10 dakika kal, bir anı bırak.
4. **Yeşil nefes:** Botanik Bahçesi’nde 3 farklı ağaç türünü işaretle.
5. **İlk kahve:** Kampüs kafelerinden birinde ilk kez bir şey iç.
6. **Gece Ege’si:** Gün batımından sonra 2 durak keşfet.
7. **Rota: Mühendislik Hattı:** Mühendislik → Bilgisayar → Kütüphane.
8. **Rota: Merkez:** Rektörlük → Kütüphane → Kültür Merkezi.
9. **Bilgi: 1955:** Kuruluş yılı ve ilk fakülte sorusu.
10. **Bilgi: Kampüs:** “Ege’nin en eski ağacı hangi alanda?” (kaynaklı)
11. **Sosyal: Buluşma:** Bir arkadaşınla aynı anda aynı durakta ol.
12. **Anı: İlk yağmur** (manuel tetikleme) veya **ilk gece**.

> Günlük 3 görev, haftalık 1 rota, sezonluk 1 kampanya. Aynı anda 5’ten fazla görev gösterme.

### 9.3 Günlük görev üretimi (sunucusuz)

- Görev havuzu içerik dosyasında; cihaz tarihine göre deterministik seçim (`seed = gün + cihazId`).
- Böylece sunucu olmadan “her gün farklı” hissi verir.
- Görev ataması cihazda; tekrar oynanabilir.

---

## 10. Anı defteri (duygusal çekirdek)

Oyunun asıl ödülü. Üç tür anı:

1. **Otomatik “ilk”ler:** ilk keşif, ilk gece, ilk arkadaşla buluşma, aynı yere 5. geliş...
2. **Kullanıcı anıları:** fotoğraf + kısa not + 10 saniyelik ortam sesi (isteğe bağlı).
3. **Kart anıları:** keşfedilen POI kartı, tarih damgasıyla albüme düşer.

**Anı defteri görünümü:**

- Zaman çizelgesi (yeniden eskiye)
- Harita üzerinde anı pinleri
- “Bu ay” özeti: kaç yeni yer, kaç anı, en çok gidilen kategori
- Dışa aktarma: JSON yedeği + paylaşılabilir PNG kart

**Gizlilik:** fotoğraf ve ses **cihazda** kalır; dışa aktarım kullanıcı onayıyla.

### 10.1 Paylaşım kartı (26)

- 1080×1350 PNG, Canvas ile cihazda üretilir.
- İçerik: mühür, mekân adı, tarih, “burada ilk kez…” cümlesi, kısa dalga.
- Web Share API ile paylaşılır; sunucu yok.
- Kartta tam konum, öğrenci no, e-posta **yok**.

---

## 11. Sosyal katman (sunucusuz)

### 11.1 Arkadaşlık

- Profil cihazda: takma ad + otomatik avatar + **Ege Kimliği** (`EGE-XXXX-XXXX`).
- Arkadaş ekleme: **QR** (çevrimdışı) veya 8 karakterlik kimlik kodu.
- Karşılıklı onay: iki cihaz da birbirini eklemeli.

### 11.2 Yakınlık ve senkron

Üç kanal, önem sırasıyla:

1. **QR paket alışverişi (MVP):** A cihazı küçük, imzalı bir paket üretir (arkadaş kartı / hediye bileti / haftalık özet); B kamerayla okur. Ağ gerekmez, tamamen çevrimdışı. Hediye ve arkadaşlık bu kanaldan yürür.
2. **WebRTC DataChannel (opsiyonel):** Aynı ağda daha büyük senkron; QR ile el sıkışma. Zorunlu değil.
3. **Dosya yedeği:** Tüm verinin şifreli JSON dışa/içe aktarımı. Cihaz değiştirme ve son çare.

> Kısa “hediye kodu” ile imzalı bilet taşımak güvenli değil (imza sığmaz). Bu yüzden hediye **QR** ile veya dosya ile gider; 8 karakterlik kod yalnızca **kimlik** içindir.

### 11.3 Hediye

- Hediyeler: kozmetik kart çerçevesi, “kahve” pulu, anı kartı, rozet parçası.
- **XP/puan hediye edilmez** (ekonomi bozulmasın).
- Hediye bileti: `{giftId, from, to?, itemId, nonce, expiry, signature}`.
- Aynı nonce ikinci kez kullanılamaz (cihazdaki defter).

### 11.4 Liderlik tablosu

- **Sadece arkadaşlar.** Global tablo yok (sunucu yok).
- Haftalık XP; senkron sırasında birleşir.
- “Arkadaş bildirimi” etiketi: veriler imzalı ama doğruluğu arkadaşın cihazına emanet.
- Sıralama baskı kurmasın diye ilk 3’ten sonrası “sen + arkadaşların” olarak gösterilir.

### 11.5 Birlikte keşif

- İki cihaz aynı POI’deyken **imzalı varlık kanıtı** paylaşır: `{poiId, ts, friendId}`.
- İki kanıt 5 dakika içinde ve aynı yarıçapta ise “birlikte keşif” anısı + 40 XP.
- Sunucu yok; doğrulama cihazlar arası.

---

## 12. Sezonlar ve özel günler

| Sezon | Zaman | Tema | Ödül |
|---|---|---|---|
| **Oryantasyon** | Eylül–Ekim | “İlk 10 gün” | Özel çerçeve, “Ege’li” rozeti |
| **Bahar Şenliği** | Mayıs | “Kampüsün en renkli günü” | Sınırlı anı kartı |
| **Sınav Dönemi** | Aralık–Ocak / Mayıs–Haziran | “Sakin mod” | Kütüphane/çay rotası, düşük baskı |
| **Mezuniyet** | Haziran | “Veda değil, iz” | Mezun kartı, anı kitabı çıktısı |

Sezon içerikleri de yerel JSON; sunucu gerekmez.

---

## 13. Ses ve görsel dil

### 13.1 Ses (21-D, tamamen kod)

- **Web Audio API** ile prosedürel: bölgeye göre ambiyans (yeşil alan, bina, su), yumuşak dalga gürültüsü, UI çanları.
- Müzik dosyası yok; lisans sorunu yok; uygulama boyutu küçük.
- İlk açılışta ses kapalı; kullanıcı açarsa hatırlanır.
- `prefers-reduced-motion` + ses kısma tek dokunuşla.

### 13.2 Görsel

- `tokens/tokens.css` ve `DESIGN.md` birebir.
- Harita stili: paper zemin, lacivert yol, turkuaz su; POI pinleri kategori renkli.
- Gece modu (18-B): gün batımı/gün doğumu cihaz saatine göre; lacivert zemin, turkuaz vurgu.
- Maskot yok (20); kullanıcı avatarı geometrik, kimlikten üretilir.

---

## 14. Dil ve erişilebilirlik

- **TR + EN** (22-B). Tüm içerik JSON’da iki dilli; eksik çeviri build’de hata verir.
- `lang` özniteliği, tarih/sayı yerelleştirmesi.
- Kontrast: `DESIGN.md` eşikleri.
- Dokunma hedefi ≥ 44 px; harita pinleri 48 px.
- Renk körlüğü: kategori + durum ikonla da gösterilir.
- Ekran okuyucu: harita için liste görünümü alternatifi (“Yakındaki mekânlar”).
- Hareket azaltma: harita animasyonları ve dalga durur.

---

## 15. UX akışları

### 15.1 İlk açılış (60 saniye)

1. Karşılama: “Ege’yi keşfetmeye hazır mısın?” (TR/EN)
2. Kısa tanıtım: 3 ekran — gez, biriktir, paylaş.
3. İzin: konum “şimdi değil” seçeneğiyle. Seçmezse demo modu.
4. Profil: takma ad (opsiyonel), avatar otomatik, dil.
5. İlk görev: “Rektörlük önündeki mühür alanı” veya demo ise “haritada Rektörlük’ü bul”.

### 15.2 Keşif anı

- Haritada pin → mesafe + yön.
- Varışta: kart animasyonu (tek “dealt moment”), kısa hikâye, soru.
- “Anıya ekle” opsiyonel fotoğraf/not.
- XP + rozet ilerlemesi; “paylaş” ve “arkadaşına gönder” opsiyonel.

### 15.3 Arkadaş ekleme

- Profil → “Arkadaş ekle” → QR göster / tara veya kod gir.
- Karşılıklı onay sonrası arkadaş listesi.
- Yakınlıkta “senkronize et” → XP ve rozetler birleşir.

### 15.4 Hediye

- Koleksiyondan bir kart seç → “hediye et” → imzalı QR bilet üret.
- Alan taraf QR’ı tarar → doğrular → kabul → kart albüme düşer.
- Aynı bilet (nonce) ikinci kez kullanılamaz.

---

## 16. İçerik üretimi ve yönetişim (23)

### 16.1 İçerik türleri

| Tür | Örnek | Kaynak |
|---|---|---|
| POI hikâyesi | “Bu bina 1955’ten beri...” | `ege.edu.tr`, birim sayfaları |
| “Biliyor muydun” | sayı/tarih/başarı | resmî yayınlar |
| Quiz sorusu | 4 seçenek + açıklama | resmî kaynak |
| Görev metni | 1–2 cümle | editör |
| Rozet adı/açıklaması | “Gece Ege’si” | editör |
| Çeviri | TR ↔ EN | çeviri |

### 16.2 Üretim hattı

1. **Taslak:** sen + alt ajanlar (kaynaklı).
2. **Doğrulama:** her fakt için URL + erişim tarihi.
3. **Redaksiyon:** ton, uzunluk, iki dillilik.
4. **Onay:** ilgili birim / İletişim Fakültesi (özellikle tarih ve başarı iddiaları).
5. **Yayın:** JSON dosyası; sürüm numarası.

### 16.3 Ton kuralları

- 1–2 cümle; en fazla 220 karakter.
- “Siz” değil “sen” (oyun içi), resmî bilgi kartlarında nötr.
- Abartı yok: “Türkiye’nin en iyisi” gibi doğrulanamaz iddia yok.
- Kişisel veri yok: hoca/öğrenci adı, fotoğrafı, iletişim bilgisi yok.
- Espri hafif; kampüs hayatına dair, kimseyi küçültmeyen.

---

## 17. MVP ve yol haritası

| Faz | Durum | Çıktı |
|---|---|---|
| **P0 — İçerik ve veri** | ✅ | 27 POI, 27 quiz, TR/EN, kaynak listesi, kampüs alanı |
| **P1 — Web prototipi** | ✅ | Harita, demo modu, keşif, anı defteri, rozet, yerel kayıt |
| **P2 — Gerçek konum** | ✅ | GPS, doğruluk/yarıçap, gece modu, paylaşım kartı |
| **P3 — Sosyal** | ◐ | Kimlik + QR gösterimi var; QR okuma/hediye/arkadaş tablosu yok |
| **P4 — Cila** | ◐ | Prosedürel ses, erişilebilirlik, TR/EN; mobil sarmalayıcı yok |

Çalışan demo: `app/` · kurulum `app/README.md`.

**Demo eşiği karşılandı:** tarayıcıda açılır, harita gelir, 27 durak keşfedilebilir, anı kaydedilir, kart paylaşılır.

---

## 18. Riskler ve kararlar

| Risk | Etki | Karar |
|---|---|---|
| GPS sahteleme | Arkadaş tablosu güvenilmez | Sunucu yok; arkadaş çevresi + makullük kontrolü; ödüller kozmetik |
| Global liderlik | Sunucu gerektirir | Şimdilik yok; arkadaş tablosu |
| iOS PWA kısıtları | Bildirim/arka plan konum | Prototipte yok; mobil sarmalayıcıda çözülür |
| Harita çevrimdışı | Demo modu internet ister | Kampüs PMTiles paketi (≈5–15 MB) |
| İçerik doğruluğu | Marka güveni | Kaynak zorunlu, birim onayı |
| Logo izni | Yayın riski | “Resmî değil” ibaresi + onay süreci |
| Kapsam şişmesi | Bitmez | P0–P4; MVP 18 POI |

---

## 19. Açık kalan 3 şey

1. **Kampüs sınırı:** Bornova’nın hangi kapılar arası dahil? (Harita ekibi çizecek.)
2. **İçerik onayı:** Tarih/başarı iddialarını kim onaylayacak? (Birim mi, İletişim Fakültesi mi?)
3. **İsim:** “Ege’yi Keşfet” çalışma adı; “Ege’de İlk” daha duygusal bir alternatif.

---

*Bu doküman konsept kilididir. Teknik uygulama için `docs/TEKNIK-MIMARI.md`, marka için `BRAND.md`, tasarım token’ları için `DESIGN.md`.*
