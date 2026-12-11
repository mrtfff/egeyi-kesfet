# Ege’yi Keşfet — Teknik Mimari

> Kısıt: **sunucu yok, veritabanı yok, hesaplar cihazda.** Uygulama tamamen istemci taraflı.
> Hedef: tarayıcıda çalışan PWA prototipi; sonra Capacitor ile mobil sarmalayıcı.
> Tarih: 10 Aralık 2026

---

## 1. Kısıtlar ve sonuçları

| Kısıt | Sonuç |
|---|---|
| Sunucu yok | Global liderlik, hesap kurtarma, bulut yedek yok |
| Veri cihazda | IndexedDB + dosya dışa aktarımı; cihaz değişince manuel taşıma |
| Arkadaşlık P2P | QR/kod ile kimlik, yakınlıkta paket alışverişi |
| Konum hassas | Konum hiçbir yere gönderilmez; sadece “şu POI keşfedildi” bilgisi paylaşılır |
| Prototip | Tek geliştirici + ajanlar; 4–6 hafta |

**Tek büyük ödün:** doğrulanabilir rekabet yok. Bu yüzden rekabet **arkadaş çevresiyle** ve **kozmetik** tutuluyor.

---

## 2. Teknoloji yığını

| Katman | Seçim | Neden |
|---|---|---|
| Build | Vite + React + TypeScript | Hızlı, PWA eklentisi hazır |
| Harita | MapLibre GL JS | Açık kaynak, vektör, özelleştirilebilir |
| Harita verisi | OpenStreetMap + PMTiles (kampüs paketi) | Ücretsiz, çevrimdışı, lisans temiz |
| Çevrimdışı | `pmtiles` + service worker | Tek dosya, range okuma |
| Yerel DB | Dexie (IndexedDB) | Şema versiyonlama, sorgu |
| Durum | Zustand | Küçük, sade |
| Kimlik | Web Crypto (ECDSA P-256) | Tarayıcıda anahtar üretimi |
| QR | `qrcode` (üret) + `jsQR` (oku) | Çevrimdışı, kamera |
| Ses | Web Audio API | Dosyasız, prosedürel |
| Paylaşım | Canvas API + Web Share API | Sunucusuz PNG |
| i18n | i18next + JSON | TR/EN |
| PWA | `vite-plugin-pwa` | Kurulabilir, cache |
| Test | Vitest + Playwright | Birim + uçtan uca |
| Mobil (P4) | Capacitor | Aynı kod tabanı |

> **Sunucu yok** ama harita karoları bir yerden gelmeli. Prototipte OpenFreeMap (anahtarsız) kullanılabilir; çevrimdışı demo için kampüs PMTiles paketi uygulamayla birlikte gelir.

---

## 3. Veri modeli

```ts
type Lang = "tr" | "en";

interface Profile {
  id: string;              // EGE-XXXX-XXXX (pubkey parmak izi)
  publicKey: string;       // base64 (SPKI)
  nickname: string;
  avatarSeed: string;
  createdAt: number;
  lang: Lang;
  xp: number;
  level: number;
  demo: boolean;           // demo ilerlemesi ayrı
}

interface Poi {
  id: string;
  campus: "bornova";
  name: Record<Lang, string>;
  category: PoiCategory;
  lat: number;
  lng: number;
  radius: number;          // metre
  indoor: boolean;
  story: Record<Lang, string>;
  fact?: Record<Lang, string>;
  sources: string[];       // URL + erişim tarihi
  media?: { image?: string; alt?: Record<Lang, string> };
}

type PoiCategory =
  | "faculty" | "library" | "food" | "green" | "art"
  | "sport" | "dorm" | "admin" | "health" | "gate";

interface Discovery {
  poiId: string;
  firstAt: number;
  lastAt: number;
  count: number;
  demo: boolean;
}

interface Memory {
  id: string;
  poiId?: string;
  kind: "first" | "user" | "card" | "coop";
  title: Record<Lang, string>;
  note?: string;
  photo?: Blob;            // cihazda
  audio?: Blob;            // 10 sn, cihazda
  createdAt: number;
  shareable: boolean;
}

interface Quest {
  id: string;
  type: "explore" | "quiz" | "route" | "time" | "social" | "memory";
  title: Record<Lang, string>;
  body: Record<Lang, string>;
  poiIds?: string[];
  quiz?: { question: Record<Lang, string>; options: Record<Lang, string[]>; answer: number; explain: Record<Lang, string> };
  rewardXp: number;
  window?: { from: string; to: string }; // sezon
}

interface Achievement {
  id: string;
  name: Record<Lang, string>;
  desc: Record<Lang, string>;
  icon: string;
  unlockedAt?: number;
  progress?: { current: number; target: number };
}

interface Friend {
  id: string;
  publicKey: string;
  nickname: string;
  avatarSeed: string;
  addedAt: number;
  lastSyncAt?: number;
  // arkadaşın son bildirdiği özet
  summary?: { xp: number; level: number; badges: number; weekXp: number; updatedAt: number; sig: string };
}

interface GiftToken {
  v: 1;
  giftId: string;          // uuid
  from: string;            // EGE-...
  to?: string;             // hedef arkadaş (opsiyonel)
  itemId: string;
  nonce: string;
  exp: number;
  sig: string;
}

interface Settings {
  theme: "auto" | "light" | "dark";
  sound: boolean;
  reducedMotion: boolean;
  analyticsOptIn: boolean;
  demoSafe: boolean;
}
```

**Dexie tabloları:** `profile`, `pois`, `discoveries`, `memories`, `quests`, `achievements`, `friends`, `gifts`, `settings`, `syncLog`.

---

## 4. Kimlik ve kriptografi

### 4.1 Cihaz kimliği

- İlk açılışta `crypto.subtle.generateKey({name:"ECDSA", namedCurve:"P-256"}, ...)`.
- Özel anahtar **çıkarılamaz** (`extractable: false`) ve IndexedDB’de saklanır.
- Genel anahtar dışa aktarılır; kimlik:

```
fingerprint = base32(SHA-256(SPKI))[0:8]
id = "EGE-" + fingerprint[0:4] + "-" + fingerprint[4:8]
```

- Kullanıcıya gösterilen kod budur. Takma ad değişse bile kimlik sabit.

### 4.2 İmza

- Tüm P2P paketleri imzalanır: `sign(JSON.stringify(payload))`.
- Alıcı, gönderenin genel anahtarıyla doğrular.
- İmza kimliği kanıtlar, **doğruluğu kanıtlamaz** (arkadaşın kendi XP’sini şişirebilir). Bu bilinçli bir ödün.

### 4.3 Yedekleme

- “Yedek al”: veritabanı JSON’a çevrilir, kullanıcının parolasıyla `AES-GCM` ile şifrelenir, dosya indirilir.
- “Yedekten yükle”: dosya + parola → geri yükleme.
- Parola kaybolursa kurtarma yok; uyarı gösterilir.

---

## 5. Harita ve çevrimdışı

### 5.1 Katmanlar

1. **Taban:** kampüs PMTiles (vektör).
2. **POI:** GeoJSON kaynak, kategoriye göre renk/ikon.
3. **Kullanıcı:** konum noktası + doğruluk halkası.
4. **Rota:** MapLibre line layer.

### 5.2 PMTiles paketi

Kampüs bbox’ı için tek seferlik çıkarım:

```bash
pmtiles extract https://build.protomaps.com/20261201.pmtiles \
  --bbox=27.19,38.44,27.26,38.48 \
  campus.pmtiles
```

- Hedef boyut: **5–15 MB** (z13–z17).
- Uygulama içinde `pmtiles://` protokolü ile okunur.
- Service worker, dosyayı Cache API’de tutar; range isteklerini karşılar.
- Çevrimdışı değilse OpenFreeMap’e düşer.

> **Lisans:** OSM verisi için haritada “© OpenStreetMap katkıcıları” atfı zorunlu. Protomaps/OpenFreeMap kullanım koşulları README’ye yazılacak.

### 5.3 Stil

- `paper` zemin `#F5FAFD`, yollar `#FFFFFF` + `#D8E3EC` kenar, su `#80CDEC`, yeşil `#D9F0F9`.
- Gece: zemin `#0E0E2A`, yollar `#1F1E58`, su `#0D71D1`.
-POI pinleri: kategori rengi + beyaz halka; 48 px dokunma alanı.

---

## 6. Konum ve keşif

### 6.1 Akış

```
watchPosition → doğruluk filtresi (>50 m ise uyar)
→ en yakın POI'ye haversine mesafe
→ mesafe <= radius ise "aday varış"
→ 5 sn dwell + makullük kontrolü
→ Discovery kaydı + kart açılışı
```

### 6.2 Makullük kontrolleri (anti-cheat)

| Kontrol | Kural | Ne yapar |
|---|---|---|
| Hız | Son konumdan bu yana > 200 km/s | Reddet, logla |
| Işınlanma | 30 sn’de > 1 km | Reddet |
| Doğruluk | accuracy > 50 m | “Yakınındasın” onayı |
| Dwell | 5 sn | Araçla geçişi azaltır |
| Demo ayrımı | demo bayrağı | Tabloya girmez |
| Mock konum | Tarayıcıda güvenilir tespit yok | Kabul; ödüller kozmetik |

> Web’de GPS sahteleme tamamen engellenemez. Bu yüzden rekabet arkadaş çevresiyle sınırlı ve ödüller kozmetik. Bu bir hata değil, bilinçli tasarım.

### 6.3 İç mekân

- `indoor: true` POI’lerde GPS zayıf; kullanıcı “İçerideyim” onayı verir.
- Suistimal riski düşük olduğu için ek kanıt istenmez.

---

## 7. P2P: arkadaşlık, hediye, senkron

Üç kanal var; **MVP’de 1 ve 3**, ileri fazda 2.

### 7.1 Kanal 1 — QR paket alışverişi (MVP, sunucusuz, çevrimdışı)

Tek cihazın ürettiği küçük, imzalı paket; diğer cihaz kamerayla okur. Ağ gerekmez.

**Arkadaş kartı (~250 bayt):**

```json
{ "v":1, "id":"EGE-7K2M-9Q4X", "pk":"...", "nick":"ada", "av":"s3",
  "ts":1765000000, "sig":"..." }
```

**Hediye bileti (~200 bayt):**

```json
{ "v":1, "giftId":"...", "from":"EGE-...", "to":"EGE-...",
  "itemId":"frame-wave", "nonce":"...", "exp":1767600000, "sig":"..." }
```

**Haftalık özet (~180 bayt):**

```json
{ "v":1, "id":"EGE-...", "xp":1240, "level":3, "badges":7,
  "weekXp":180, "ts":1765000000, "sig":"..." }
```

- QR kapasitesi: 2–3 KB (hata düzeltme M). Bu paketler rahat sığar.
- Akış: göster → tara → doğrula → kaydet. Karşılıklı arkadaşlık için iki taraf da birbirini tarar.
- Hediye: alıcı kodu tarar, `nonce` daha önce görülmediyse kabul eder.

### 7.2 Kanal 2 — WebRTC DataChannel (opsiyonel, P3+)

- Sinyalleşme yine QR ile: A `offer` QR’ı, B `answer` QR’ı.
- Aynı ağda host candidate ile çalışır; internet varken STUN kullanılabilir (STUN bizim sunucumuz değil).
- Avantaj: tek seferde daha büyük senkron (tüm koleksiyon).
- Risk: iOS/Safari mDNS, ağ yapılandırması. Bu yüzden **zorunlu değil**.

### 7.3 Kanal 3 — Dosya yedeği (MVP)

- “Dışa aktar”: tüm veri JSON (isteğe bağlı şifreli).
- “İçe aktar”: dosya seç → birleştir.
- Cihaz değiştirme ve tam senkron için son çare.

### 7.4 Birleştirme kuralları

| Veri | Kural |
|---|---|
| XP | `max(local, remote)` |
| Keşifler | Birleşim; `firstAt` en erken |
| Rozetler | Birleşim |
| Anılar | Birleşim (id çakışırsa yerel kalır) |
| Hediyeler | `nonce` defteri; tekrar kullanım reddedilir |
| Arkadaş özeti | `updatedAt` en yeni |

---

## 8. Arkadaş liderlik tablosu

- Kaynak: `friends[].summary`.
- Sıralama: haftalık XP (yerel hafta başı).
- “Sen” satırı her zaman görünür.
- İlk 3 dışındakiler “sen + arkadaşların” olarak listelenir (baskıyı azaltır).
- Veri imzalı; doğruluğu arkadaşın cihazına emanet. UI’da “arkadaş bildirimi” etiketi.

---

## 9. Görev ve içerik yükleme

- İçerik `content/` altında JSON; build sırasında doğrulanır (şema + iki dillilik + kaynak zorunluluğu).
- Günlük görev seçimi deterministik:

```ts
const seed = hash(`${deviceId}:${yyyy-mm-dd}`);
const daily = pickN(questPool.daily, 3, seed);
```

- Sezon içerikleri `window.from/to` ile filtrelenir.
- İçerik güncellemesi: yeni JSON sürümü; kullanıcı verisi korunur.

---

## 10. Ses (prosedürel)

- `AudioContext` tek örnek; kullanıcı etkileşiminde başlar.
- Katmanlar:
  - **Ambiyans:** filtrelenmiş pembe gürültü + yavaş LFO (bölgeye göre frekans).
  - **UI:** kısa sinüs/triangle çan, 80–120 ms.
  - **Ödül:** 3 notalı arpej (keşif), 5 notalı (rozet).
- Ses seviyesi tek master gain; kapatınca suspend.
- `prefers-reduced-motion` sesi kapatmaz; ayrı ayar.

---

## 11. Paylaşım kartı

- `OffscreenCanvas` 1080×1350.
- Katmanlar: lacivert zemin + dalga, mühür (PNG), POI adı, tarih, “burada ilk kez…”, alt bilgi.
- `canvas.toBlob()` → `navigator.share({files})`; desteklenmiyorsa indir.
- Konum, öğrenci no, e-posta **asla** karta girmez.

---

## 12. Gizlilik ve KVKK

- Konum **cihazdan çıkmaz**; sunucuya gönderilmez.
- Arkadaşlarla paylaşılan: takma ad, kimlik, XP, rozet sayısı. **Koordinat yok.**
- Fotoğraf/ses cihazda; paylaşım kullanıcı eylemiyle.
- İlk açılışta aydınlatma metni + açık rıza; konum izni ayrı sorulur.
- “Tüm verilerimi sil” tek düğme.
- Anonim araştırma dışa aktarımı opsiyonel ve varsayılan kapalı.

---

## 13. Performans ve pil

- Harita yalnızca görünürken render; sekme arka planda `watchPosition` durdurulur.
- Konum `enableHighAccuracy: true`, `maximumAge: 5000`, `timeout: 10000`.
- Görseller `loading="lazy"`, WebP.
- İlk yükleme hedefi: < 250 KB JS (harita hariç), < 2 sn.
- PMTiles tembel yüklenir; demo modunda önce kampüs paketi.

---

## 14. Klasör yapısı (öneri)

```
src/
├── app/            # router, providers
├── features/
│   ├── map/        # MapLibre, POI layer, stil
│   ├── discover/   # geofence, kart, quiz
│   ├── memories/   # defter, foto/ses, paylaşım
│   ├── quests/
│   ├── achievements/
│   ├── social/     # kimlik, QR, hediye, tablo
│   └── settings/
├── lib/
│   ├── db.ts       # Dexie
│   ├── crypto.ts   # ECDSA, yedek
│   ├── geo.ts      # haversine, makullük
│   ├── qr.ts
│   ├── audio.ts
│   └── i18n.ts
├── content/
│   ├── pois.bornova.json
│   ├── quests.json
│   ├── quizzes.json
│   ├── achievements.json
│   └── i18n/{tr,en}.json
└── styles/         # tokens + ui
```

---

## 15. Test planı

| Test | Ne |
|---|---|
| Birim | haversine, hız kontrolü, token imza/doğrulama, merge |
| Uçtan uca | onboarding → demo keşif → anı → paylaşım |
| Çevrimdışı | uçak modu: harita, keşif, anı |
| Cihaz | Android Chrome, iOS Safari, masaüstü |
| Erişilebilirlik | klavye, ekran okuyucu, kontrast |
| Dayanıklılık | 1000 keşif, 500 anı, 100 arkadaş |

---

## 16. Riskler

| Risk | Olasılık | Etki | Azaltma |
|---|---|---|---|
| iOS’ta PWA konum kısıtı | Orta | Orta | Capacitor (P4) |
| PMTiles range/offline sorunu | Orta | Yüksek | Erken prototip; raster yedek |
| QR okutma zorluğu | Düşük | Orta | Büyük QR, yedek kod |
| Sahte konum | Yüksek | Düşük | Kozmetik ödül, arkadaş tablosu |
| İçerik yanlışlığı | Orta | Yüksek | Kaynak zorunlu, birim onayı |
| Kapsam | Yüksek | Yüksek | P0–P4, MVP 18 POI |

---

## 17. Uygulama durumu (demo)

| Katman | Durum |
|---|---|
| Vite + React + TS | ✅ `app/` |
| MapLibre + OpenFreeMap | ✅ (çevrimdışı değil) |
| 55 POI + quiz + kaynak | ✅ `app/src/data/content.json` |
| Demo modu / gerçek konum | ✅ |
| Dexie kalıcılık | ✅ tek `kv` kaydı |
| XP, seviye, rozet, günlük görev | ✅ |
| Anı defteri + fotoğraf | ✅ |
| Paylaşım kartı (Canvas) | ✅ |
| TR/EN + tema + ses | ✅ |
| QR kimlik gösterimi | ✅ |
| QR okuma / hediye bileti / P2P | ⛔ sonraki faz |
| Arkadaş liderlik tablosu | ⛔ sonraki faz |
| PMTiles çevrimdışı paket | ⛔ sonraki faz |
| Android APK (Capacitor) | ✅ `build/egeyi-kesfet-demo.apk` |

### Uygulanan teknik notlar

- **MapLibre worker:** Vite üretim derlemesinde varsayılan worker yolu kırıldığı için `setWorkerUrl()` + `?url` ile açıkça bağlandı.
- **Harita stili:** OpenFreeMap `positron` / `dark`.
- **Kampüs alanı:** POI’lerin dışbükey zarfı (convex hull) — resmî sınır değil, oyun alanı göstergesi.
- **Depolama:** Dexie `kv` tablosunda tek state kaydı; hedef şema (keşif/anı/arkadaş tabloları) henüz ayrıştırılmadı.
- **Kimlik:** demo şimdilik rastgele `EGE-XXXX-XXXX` üretiyor; ECDSA anahtar çifti sonraki faz.
- **İçerik:** 55 durak, 55 quiz; metinler temkinli ve kaynaklı, yayın öncesi birim onayı gerekli.
- **Marker hizası:** marker elemanı `position:absolute` olmalı; `position:relative` + `transform` geçişi zoom sırasında kaymaya yol açıyordu. Ayrıca 55 pin için ekranda çakışanlar gizlenir (declutter); yakınlaştırınca açılır.

### Android paketleme notları

- Capacitor **7.6.11**, AGP 8.7.2, Gradle 8.11.1, JDK **21**.
- `server.androidScheme: "https"`.
- Kotlin `stdlib-jdk7/jdk8` çakışması `app/build.gradle` içinde hariç tutuldu.
- MapLibre worker’ı `public/maplibre-worker.js` olarak kopyalanır; WebView MIME sorunu yok.
- `@capacitor/status-bar`, `@capacitor/share`, `@capacitor/filesystem` eklendi.
- İzinler: INTERNET + FINE/COARSE_LOCATION; ekran dikey.
- Debug imzalı APK; mağaza için release keystore gerekir.

## 18. İlk sonraki adım

1. QR okuma + imzalı hediye bileti.
2. ECDSA kimlik ve arkadaş özeti (arkadaş tablosu).
3. Kampüs PMTiles paketi (çevrimdışı).
4. İçerik 70 durağa çıkarma ve birim onayı.
5. Capacitor ile mobil paketleme.
