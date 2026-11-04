# Film Diary — Frontend rehberi

React, kullanıcıya Film Diary ekranlarını gösterir. Bu repo için başlangıç noktası Keşfet'teki örnek veriler, mevcut film ve dizi kartları ve detay adresleridir. [Ortak servis sözleşmesi ve değişiklik kaydı](https://github.com/erenuguz/film-diary-backend/blob/docs/service-guides/docs/SERVICE_GUIDE.md)

## Bugün çalıştır

- Node 24 kullan. Proje kökünde `npm ci` kilit dosyasındaki bağımlılıkları kurar. `npm run dev` Vite geliştirme sunucusunu açar.
- `npm run lint` kod kurallarını, `npm run build` derlenebilirliği kontrol eder.
- Mevcut Keşfet sayfası örnek veri kullanır. `/movies/:movieId` ve `/series/:seriesId` adresleri geçici durum ekranlarını açar.

## İlk entegrasyonda ne yapacağız?

1. Detay adresinden içerik türünü ve slug'ı al. Örneğin `/movies/interstellar`, `movie` ve `interstellar` demektir.
2. Spring'in öneri API'sine GET isteği gönder. GET bir okuma isteğidir. Spring'den gelen JSON, kart verilerini taşıyan bir `items` listesi içerir. Python çağrısı Spring'in sorumluluğundadır.
3. `mediaType` ile mevcut `MovieCard` veya `SeriesCard` bileşenini seç. Kartın bağlantısı mevcut detay rotasını kullansın. Sıralamayı Spring'in verdiği haliyle göster.
4. Öneri bölümünde yükleniyor, boş sonuç ve hata durumlarını ayır. Öneri isteği başarısız olursa detay ekranı görünür kalır. Detay adresi değiştiğinde önceki içeriğin yanıtını yeni detayda gösterme.

İlk API bağlantısında yerelde tarayıcının `/api` isteklerini Spring'e iletmek için Vite proxy kullanabiliriz. Bu ayar planlanıyor. Yerel ortam dosyası eklenirse önce `.gitignore` kapsamına al.

## Diğer servisleri ne zaman haberdar et?

Kartın yeni bir zorunlu alana ihtiyacı olursa, rota kimliği değişirse veya boş liste ve hataların davranışı değişecekse ortak sözleşmeyi Spring değişikliğiyle birlikte güncelle. Aday seçimini etkiliyorsa Python rehberine de ilgili işi ekle. Doğrulamada film ve dizi detayında birer kart, doğru kart bağlantısı, boş liste ve Python kapalıyken hata görünümü bulunmalı. Uygulanıp doğrulanan değişiklik için ortak kayda PR ve test sonucunu ekle.
