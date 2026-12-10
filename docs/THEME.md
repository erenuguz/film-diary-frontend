# Tema ve bileşen stilleri

`src/styles/theme.css` giriş dosyasıdır. Tasarım değerlerini aşağıdaki dosyalardan yükler:

| Dosya | Görevi |
|---|---|
| `theme/tokens.css` | Yazı, boşluk, köşe, süre ve katman gibi ortak değerler |
| `theme/colors.css` | Açık ve koyu temanın renk paletleri |
| `theme/components.css` | Bileşenlere ait boyutlar ve ortak değerlere bağlantılar |
| `theme/responsive.css` | Ekran eşikleri ve hareket azaltma tercihi |

Yollar `src/styles` klasörüne göredir. Her bileşenin CSS dosyası kendi yerleşimini ve tema değişkenlerini nasıl kullandığını tanımlar.

## Tasarımı değiştirmek

Genel renk değişikliği için `colors.css` içindeki ilgili paleti değiştir. Tek bileşenin tasarımı için `components.css` içindeki bileşen değişkenlerini düzenle. Aynı değişkeni aynı kapsamda birden fazla kez tanımlama.

Film ve dizi kartları ayrı dosyalara ve ayrı değişkenlere sahiptir. İkisi de ortak renk paletini kullanabilir; dizi kartının değişkenlerini film kartının değişkenlerine bağlama.

`display: flex`, `min-width: 0`, `width: 100%` ve liste sıfırlamaları gibi yapısal kurallar için ayrı değişken gerekmez. Renk, yazı boyutu, boşluk, köşe, gölge ve ayarlanabilir ölçüler tema dosyalarında tutulur. JSX içinde tasarım değerleri yazma.

Tema seçimi yerleşimi değiştirmez. Font ailesi, boyutlar, boşluklar, köşeler, grid ve responsive kurallar `components.css` ile `responsive.css` içinde ortak tanımlanır. `data-theme` seçicileri yalnızca `colors.css` içinde renk, yüzey, kenarlık rengi ve gölge değerlerini değiştirir.

Ana sayfa ve Keşfet aynı `MovieCard` bileşenini kullanır. Kart içeriği veya yerleşimi için sayfaya özel bir varyant ekleme; sayfaların kapsayıcı grid düzenleri kendi alanlarına göre responsive olabilir.

## Yeni bileşen eklemek

1. JSX ve CSS dosyalarını ilgili bileşen klasöründe oluştur.
2. Gerekli tasarım değişkenlerini `components.css` içinde tek bir yerde tanımla. Uygunsa mevcut ortak token ve renkleri kullan.
3. Bileşen CSS'ini `@layer components` içine yaz.
4. Ekrana bağlı kuralları `responsive.css` içindeki uygun medya sorgusuna ekle.
5. Kullanımı kaldırılan bileşenlere ait değişkenleri de kontrol et.

CSS katman sırası `theme`, `base`, `components`, `responsive` şeklindedir. Katmanların dışına bileşen kuralları yazma; normal katmansız kurallar bunlardan daha önceliklidir.

## Ekran boyutları

Header, 1024px ve altında mobil düzene geçer. Keşfet kartları 768px altında iki, 768px ve üzerinde üç, 1024px ve üzerinde dört, 1280px ve üzerinde beş sütundur. Keşfet filtreleri 768px altında kartların üstünde görünür.

Diğer bölümlerde 600px ve 768px dar ekran kuralları; Keşfet başlığında 640px düzen değişikliği bulunur. CSS değişkenleri doğrudan medya sorgusu koşulunda kullanılamadığı için eşiklerin kendileri `responsive.css` içinde yönetilir.

Header'ın JavaScript davranışı, medya sorgusunun değiştirdiği `--header-is-mobile` değerini `src/styles/theme.js` üzerinden okur. Header eşiğini değiştirirken bu bağlantıyı koru.

`prefers-reduced-motion` durumunda geçiş süreleri azaltılır ve kart afişlerinin büyümesi kapatılır.

## Tema seçimi

Header'daki simge açık/koyu tema arasında geçiş yapar. Tercih `film-diary-theme` anahtarıyla saklanır. `public/theme-init.js`, ilk yüklemede React çalışmadan önce tercihi uygular; React tarafını `src/features/theme` yönetir.

## Kontrol

`npm run lint` ve `npm run build` çalıştır. Her iki temada mobil ve masaüstünü kontrol et. Tema değişkeninde yapılan bir değişikliğin ilgili bileşene yansıdığını, klavye odağını ve hareket azaltma tercihini dene.
