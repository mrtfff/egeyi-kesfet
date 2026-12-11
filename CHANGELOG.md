# Changelog

Bu proje [Keep a Changelog](https://keepachangelog.com/tr/1.1.0/) biçimini ve
[Semantic Versioning](https://semver.org/lang/tr/) sürümlemeyi izler.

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

[1.0.0]: https://github.com/mrtfff/egeyi-kesfet/releases/tag/v1.0.0
