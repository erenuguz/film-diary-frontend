# Film Diary Frontend

React, JavaScript ve Vite ile geliştirilen Film Diary arayüzü.

## Yerel çalıştırma

Node.js ve npm gereklidir. İlk kurulumda:

```sh
npm ci
npm run dev
```

Spring Boot backend'ini `http://localhost:8080` adresinde başlat. Vite, `/api` isteklerini geliştirme sırasında bu adrese yönlendirir. TMDB erişim bilgileri backend'de tutulur; frontend'e eklenmez.

```sh
npm run lint
npm run build
npm run preview
```

`preview` yalnızca üretim derlemesini yerel olarak gösterir. Canlı ortamda `/api` yollarını backend'e yönlendiren bir sunucu veya reverse proxy ve React sayfaları için `index.html` fallback'i gerekir. Geliştirme proxy'si üretim yönlendirmesi yerine geçmez.

## Dosyaların görevleri

- `src/api`: ortak HTTP iletişimi ve hata yanıtlarının okunması.
- `src/features/catalog`: katalog istekleri, yanıt dönüşümleri ve veri hook'ları.
- `src/features/theme`: tema seçimi ve tercihin saklanması.
- `src/pages`: rota girişleri, sayfaya özgü bölümler (`sections`) ve yerel bileşenler.
- `src/components`: ortak arayüz (`ui`) ve uygulama yerleşimi (`layout`).
- `src/styles/theme`: merkezi tasarım değerleri ve responsive kurallar.

Örneğin ana sayfa bölümleri `src/pages/home/sections` altında. Detaydaki oyuncular için `src/pages/content/sections/cast` içinde önce `CastSection`, sonra `CastList`, ardından `ActorCard` ve kartın görsel/metin bileşenleri bulunur.

Film ve dizi kartları ayrı bileşenlerdir. Keşfet'te tür, yıl, puan aralığı ve sıralama aynı liste isteğine gönderilir. Filtre veya sıralama değişikliği sayfayı ilk sayfaya döndürür. Yazıyla arama ayrı uçları kullanır ve keşif filtrelerini temizler.

Ana sayfanın afişleri ve film kartları tek bir popüler film isteğini paylaşır. Grup önerisi bölümü henüz örnek içeriktir. Kimlik doğrulama, favoriler ve izleme listesi işlemleri henüz uygulanmamıştır.

Tema düzenlemeleri için [tema rehberine](docs/THEME.md) bak.
