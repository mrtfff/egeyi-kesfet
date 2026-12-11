# Changelog

Bu proje [Keep a Changelog](https://keepachangelog.com/tr/1.1.0/) biçimini ve
[Semantic Versioning](https://semver.org/lang/tr/) sürümlemeyi izler.

## [1.1.0] — 2026-12-11

55 kampüs durağı, marker düzeltmesi, arkadaş/hediye/anı paylaşımı ve yeni APK.

### Eklendi

- Kampüs durakları **27 → 55**; yüksekokul, enstitü, yurt ve ulaşım
  kategorileriyle birlikte yeni fakülte, yemekhane, kafe ve spor alanları.
- ~3,6 km² kampüs oyun alanı: 44 noktalı konkav hull (`app/src/data/campus.ts`).
- Zorunlu takma ad (en az 2 karakter) ve boş harita paneli
  (“Bir durağa dokun” / “Yakınımdaki durağı bul”).
- Günlük görevlerin gün içinde sabitlenmesi (`daily {date, questIds}`).
- Arkadaşlar: `EGE-XXXX-XXXX` kod ile ekleme, QR gösterme, kamera ile QR
  tarama (jsqr), arkadaş listesi ve XP liderlik tablosu.
- Hediyeler: 4 hediye (kahve, çiçek, yıldız, kitap), base64url kod + QR,
  kodla alma ve aynı hediyenin ikinci kez alınamaması.
- Anı paylaşımı: açık veya hedefe özel kod/QR, “gönderen \<ad\>” etiketi,
  aynı kodun tekrar eklenememesi ve +15 XP.
- Android `CAMERA` izni; **APK v2** (1.1 / versionCode 2, 6,2 MB) ve
  emülatör doğrulaması.
- Koordinat denetimi (`docs/KOORDINAT-DENETIMI.md`) ve manuel web test
  listesi (`docs/WEB-TEST.md`).

### Düzeltildi

- Harita marker'larının zoom sırasında kayması (sapma < 1 px).
- Su Ürünleri, Mühendislik Fakültesi ve metro girişi başta olmak üzere
  koordinat hataları.

### Değişti

- Web demosu ve APK artık 55 duraklı güncel içeriği kullanıyor.
- Eski `build/egeyi-kesfet-demo.apk` (v1, 27 durak) kullanılmamalı;
  güncel dosya `build/egeyi-kesfet-v2.apk`.

## [1.0.0] — 2026-12-10

İlk yayın: marka kiti, tasarım sistemi ve çalışan demo.

### Eklendi

- Ege Üniversitesi kurumsal kimliğinden türetilmiş marka kiti
  (`brand/`): ana logo, 94 birim logosu, kurumsal doku, renk paleti,
  Montserrat fontları, antet/sunum/poster şablonları ve kılavuz PDF.
- Tasarım sistemi: CSS değişkenleri, JSON token'ları ve başlangıç
  bileşenleri (`tokens/`).
- Marka kuralları (`BRAND.md`) ve ajanlar için tasarım sistemi (`DESIGN.md`).
- Vite + React 19 + TypeScript + MapLibre GL ile çalışan web demosu (`app/`).
- 27 kampüs durağı, kategori filtreleri, keşif kartları, quiz, günlük görev,
  XP/seviye ve 12 rozet.
- Anı defteri: not + fotoğraf, 1080×1350 paylaşılabilir PNG kart.
- Sunucusuz veri katmanı (IndexedDB/Dexie), yedek indirme/yükleme.
- TR/EN arayüz, açık/koyu tema, prosedürel Web Audio sesleri.
- Capacitor 7 Android hedefi ve debug imzalı demo APK
  (`build/egeyi-kesfet-demo.apk`).
- GitHub Pages üzerinden canlı web demo.
- GitHub Actions CI (tip kontrolü + derleme) ve Pages dağıtımı.
- Oyun konsepti, teknik mimari, karar günlüğü ve test raporu (`docs/`).
- MIT lisansı (kod) ve marka hakları bildirimi (`NOTICE.md`).

[1.1.0]: https://github.com/mrtfff/egeyi-kesfet/releases/tag/v1.1.0
[1.0.0]: https://github.com/mrtfff/egeyi-kesfet/releases/tag/v1.0.0
