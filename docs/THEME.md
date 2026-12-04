# Tema ve bileşen stilleri

Tasarımın merkezi `src/styles/theme.css` dosyasıdır. Renk, yazı, boyut, boşluk, kenarlık, gölge, katman sırası ve ekran eşikleri burada yönetilir.

## Bir tasarımı değiştirmek

- Genel bir değişiklik için `--color-*`, `--font-*`, `--space-*`, `--radius-*` gibi ortak değerleri düzenle.
- Tek bileşeni değiştirmek için o bileşenin değişkenlerini düzenle. Örneğin `--search-results-background` kutuyu, `--search-result-item-poster-width` satırdaki afişi yönetir.
- Bileşen CSS dosyaları bu değişkenleri kullanır ve HTML elemanlarının temel yerleşimini tanımlar. JSX dosyaları içeriği ve davranışı yönetir.

Örneğin tema dosyasındaki `--search-results-background: var(--color-surface-raised)` genel yüzey rengine bağlıdır. Buraya farklı bir renk yazarsan yalnızca arama kutusu değişir.

## Yeni bileşen eklemek

1. Bileşenin JSX ve CSS dosyalarını kendi klasöründe oluştur.
2. Tasarım değerlerini tema dosyasındaki ilgili bileşen bölümüne ekle. Önce mevcut genel değişkenlerden yararlan.
3. CSS kurallarını `@layer components` içine yaz ve değerleri `var(--bilesen-ozelligi)` ile kullan.
4. Ekran boyutuna bağlı değişiklik gerekiyorsa tema dosyasının sonundaki uygun `@media` grubuna ekle.

`display: flex`, `min-width: 0`, `width: 100%`, liste sıfırlamaları gibi yapısal kuralların her biri için değişken oluşturmak gerekmez. Tasarımı değiştirmek için ayarlanması gereken değerler tema dosyasında bulunmalıdır. Yeni bir açıklama veya buton eklemek gibi içerik değişiklikleri ise JSX'te yapılır.

## Ekran boyutları ve CSS önceliği

Ekran eşikleri tema dosyasının `responsive` bölümünde birer kez tanımlıdır. Şu an 1024px, 768px ve 600px kullanılır. Daha geniş eşik önce, daha dar eşik sonra uygulanır.

CSS değişkenleri doğrudan `@media` koşulunda kullanılamaz. Bu nedenle ekran koşulları da tema dosyasında toplanmıştır. `theme`, `base`, `components`, `responsive` katmanları, tema dosyası önce yüklense bile mobil kuralların bileşen kurallarından sonra uygulanmasını sağlar. `base` genel sıfırlamaları, `components` bileşenlerin temel yapısını taşır. Katmanların dışına bileşen kuralı yazma; dışarıdaki normal kurallar bu katmanlardan daha önceliklidir.

Header ve mobil filtrelerin JavaScript davranışı, aynı medya gruplarında değişen `--header-is-mobile` ve `--discover-is-mobile` bayraklarını `src/styles/theme.js` üzerinden okur. Böylece eşik değiştirirken JavaScript dosyalarında ayrıca piksel değeri aramak gerekmez. Bu bayrakları ilgili medya grubundan ayırma.

`prefers-reduced-motion` tercihi tema dosyasında geçiş sürelerini azaltır. Hover gibi ekran genişliğine bağlı olmayan etkileşim kuralları kendi bileşen CSS dosyasında kalır.

## Kontrol

Değişiklikten sonra `npm run lint` ve `npm run build` çalıştır. Görünümü masaüstünde ve mobilde kontrol et. Arama kutusunun renk, yükseklik ve afiş boyutunu tema dosyasından değiştirerek bağlantıyı doğrulayabilirsin.
