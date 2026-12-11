# Android Demo APK

> **GÜNCEL:** `egeyi-kesfet-v2.apk` — 55 durak, düzeltilmiş marker hizası, arkadaş/hediye/anı paylaşımı. Eski `egeyi-kesfet-demo.apk` **v1**’dir (27 durak, marker hatası) ve kullanılmamalıdır.

Bu klasördeki APK, projenin **debug imzalı** demo derlemesidir.

| Alan | Değer |
|---|---|
| Dosya | `egeyi-kesfet-v2.apk` |
| Paket | `tr.edu.ege.kesfet` |
| Sürüm | 1.1 (2) |
| Boyut | 6,2 MB |
| minSdk / targetSdk | 23 / 35 |
| İmza | Debug sertifikası |

## Kurulum

```bash
adb install build/egeyi-kesfet-v2.apk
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
