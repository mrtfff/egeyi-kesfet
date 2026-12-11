# Karar Günlüğü — 30 Soru

> 10 Aralık 2026 · Konsept v1.0
> “Cevap” kullanıcının verdiği; “Karar” tasarıma dönüşen hali. Benim verdiğim kararlar **kalın** işaretli.

| # | Konu | Cevap | Karar / sonuç |
|---|---|---|---|
| 1 | Başarı ölçümü | C | **Ege Bağ Endeksi**: 3 soruluk anket (T0/T7/T30) + davranışsal göstergeler |
| 2 | Kitle | A/B | Ana: yeni öğrenci; ikincil: aday. Mezun/şehir halkı kapsam dışı |
| 3 | Kapsam | A (belki B) | Bornova kampüsü; diğer yerleşkeler P4 |
| 4 | Resmîlik | B | Öğrenci projesi; “resmî değil” ibaresi + logo onayı süreci |
| 5 | 3 ay sonunda | “Ege’yi görmüş ve tanımış” | Başarı = keşfedilen mekân + anı + bağ endeksi; “3 ay” bir ölçüm ufku, zorunlu süre değil |
| 6 | Fiziksel hareket | B | Opsiyonel; giden ekstra XP ve “gerçek keşif” rozeti alır |
| 7 | Konum doğrulama | A | GPS yeterli; doğruluk > 50 m ise onay |
| 8 | Oyun türü | A/C | Keşif/koleksiyon + hikâye görevleri |
| 9 | Oyuncu sayısı | A | Tek oyunculu; sosyal katman opsiyonel |
| 10 | Zaman yapısı | C/A/D | Oryantasyon kampanyası + günlük görev + sürekli açık dünya |
| 11 | Ne toplanıyor | D/E | Anı defteri + XP; fiziki ödül yok, uygulama içi rozet/başarım |
| 12 | Başarısızlık | A | Can/enerji/süre yok; stressiz |
| 13 | Harita dili | A | Gerçek OSM verisi; stilize ama gerçek dışına çıkmayan |
| 14 | Bina içi | A/C | Dış alan; müze/kütüphane iç mekânı P2, “içerideyim” onayıyla |
| 15 | Kampüs dışı | A | Yok |
| 16 | Konum izni yok | B | Demo kampüs modu; ilerleme ayrı işaretli |
| 17 | Harita bilgisi | A/B | Binalar + kafe/kütüphane/yurt gibi yaşam noktaları |
| 18 | Zaman/hava | B | Gece/gündüz; cihaz saatine göre tema |
| 19 | İçerik ağırlığı | C | Kampüs yaşamı |
| 20 | Maskot | D/A | Maskot yok; kullanıcı avatarı (kimlikten üretilen geometrik) |
| 21 | Ses | D | Ambiyans + müzik, tamamen Web Audio ile prosedürel |
| 22 | Dil | B | TR + EN |
| 23 | İçerik üretimi | (soru) | **POI hikâyeleri, quizler, görev/rozet metinleri, çeviriler.** Sen + ajanlar taslak; birim/İletişim Fakültesi onayı |
| 24 | Rekabet | A | **Arkadaş çevresi liderlik tablosu** (sunucu yok, global yok) |
| 25 | Arkadaş etkileşimi | A/B | Birlikte keşif + hediye |
| 26 | Dışa paylaşım | (soru) | **Paylaşılabilir anı kartı** (PNG, cihazda üretilir); “ilk kez” cümlesini taşır |
| 27 | Özel günler | A/B/C | Oryantasyon, bahar şenliği, sınav dönemi |
| 28 | Platform | A/B + web | PWA prototipi; Capacitor ile mobil paketleme opsiyonel |
| 29 | Ekip/zaman | Prototip | Sen + ajanlar; 4–6 hafta, P0–P4 |
| 30 | Veri/gizlilik | Cihazda | Yerel profil (hesap), IndexedDB, sunucu yok, KVKK aydınlatması |

---

## Sunucusuzluk kararları

| Konu | Karar |
|---|---|
| Kimlik | Cihazda ECDSA anahtar çifti; `EGE-XXXX-XXXX` parmak izi |
| Arkadaş ekleme | QR kart / 8 karakter kimlik; karşılıklı onay |
| Yakın veri aktarımı | QR paket alışverişi (MVP); WebRTC DataChannel opsiyonel |
| Hediye | İmzalı, tek kullanımlık QR bileti; XP hediye edilmez |
| Liderlik | Sadece arkadaş özetleri; haftalık XP |
| Yedek | Şifreli JSON dışa/içe aktarma |
| Global tablo | Sunucu gelene kadar yok |

---

## Bilinçli ödünler

1. **GPS sahteleme engellenemez.** Ödüller kozmetik, rekabet arkadaş çevresiyle.
2. **Global liderlik yok.** Sunucu olmadan imkânsız; arkadaş tablosu yeterli.
3. **Cihaz kaybı = veri kaybı.** Şifreli yedek dosyası çözüm; otomatik kurtarma yok.
4. **Harita karoları dış servis.** Prototipte OpenFreeMap; çevrimdışı için kampüs PMTiles paketi.
5. **iOS PWA sınırları.** Arka plan konum/bildirim yok; mobil sarmalayıcı P4.
