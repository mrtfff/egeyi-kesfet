# Katkı Rehberi

Teşekkürler! Bu proje bir öğrenci çalışmasıdır; katkılar memnuniyetle karşılanır.

## Geliştirme ortamı

Gereksinimler: **Node 20.19+** (CI'da Node 22 kullanılır).

```bash
cd app
npm ci
npm run dev        # http://localhost:5173
npm run typecheck  # TypeScript kontrolü
npm run build      # üretim derlemesi
```

Android için ek olarak **JDK 21** ve **Android SDK 35** gerekir:

```bash
cd app
npm run build
npx cap sync android
cd android && ./gradlew assembleDebug
```

## Dal ve commit akışı

1. `main` dalından anlamlı bir dal açın: `feat/kisa-ad`, `fix/kisa-ad`, `docs/...`.
2. Değişikliği küçük ve konuya odaklı tutun.
3. Commit mesajları kısa ve emir kipinde olsun:
   - `feat: günlük görev sayacını ekle`
   - `fix: koyu temada marker kontrastı`
   - `docs: kurulum adımlarını güncelle`
4. PR açmadan önce `npm run typecheck` ve `npm run build` çalıştırın.
5. PR açıklamasında **ne**, **neden** ve **nasıl test edildi** bölümlerini doldurun.

## Kod kuralları

- Mevcut yapı, isimlendirme ve stil korunur.
- Yeni bağımlılık eklemeden önce mevcut çözümlerle yapılıp yapılamayacağına bakın.
- Arayüz metinleri hem **TR** hem **EN** olarak `src/lib/i18n.ts` içine eklenir.
- Marka renkleri ve tipografisi için `tokens/` ve `DESIGN.md` referans alınır.
- `brand/` altındaki dosyalar Ege Üniversitesi marka haklarına tabidir;
  değiştirmeden önce `NOTICE.md` okuyun.

## Sürüm yayınlama

1. `CHANGELOG.md` içine sürüm notlarını ekleyin.
2. Sürümü `app/package.json` içinde güncelleyin.
3. Commit'leyip etiketleyin: `git tag -a v1.2.3 -m "v1.2.3"`.
4. Etiketi ve `main` dalını gönderin: `git push origin main --tags`.
5. APK'yı derleyin, SHA-256 özetini `build/SHA256SUMS` içine yazın.
6. GitHub'da **Actions → Release → Run workflow** ile etiketi girin; iş akışı
   APK'yı derleyip Release'e ekler. Alternatif olarak **Releases → Draft a new
   release** ile APK ve `SHA256SUMS` dosyalarını elle yükleyebilirsiniz.

## Hata bildirimi

Güvenlik açığı için lütfen `SECURITY.md` dosyasındaki yolu izleyin.
Diğer hatalar için issue şablonunu kullanın.
