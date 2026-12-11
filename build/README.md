# Android Demo APK

Bu klasördeki APK, projenin **debug imzalı** demo derlemesidir.

| Alan | Değer |
|---|---|
| Dosya | `egeyi-kesfet-demo.apk` |
| Paket | `tr.edu.ege.kesfet` |
| Sürüm | 1.0 (1) |
| Boyut | 9,1 MB |
| minSdk / targetSdk | 23 / 35 |
| İmza | Debug sertifikası |

## Kurulum

```bash
adb install build/egeyi-kesfet-demo.apk
```

Telefona kopyalayıp "bilinmeyen kaynaklara izin ver" ile de kurabilirsiniz.

## Doğrulama

```bash
sha256sum -c build/SHA256SUMS
```

## Yeniden derleme

```bash
cd app
npm ci
npm run build
npx cap sync android
cd android && ./gradlew assembleDebug
```

Çıktı: `app/android/app/build/outputs/apk/debug/app-debug.apk`

> Debug APK dağıtım içindir; mağaza yayını için release keystore ile imzalanmalıdır.
