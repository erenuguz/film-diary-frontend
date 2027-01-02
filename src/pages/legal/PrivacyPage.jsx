import {Link} from 'react-router';
import {useDocumentTitle} from '@/hooks/useDocumentTitle';
import '../about/AboutPage.css';

export default function PrivacyPage() {
    useDocumentTitle('Gizlilik bildirimi');
    return <article className="about-page">
        <h1>Gizlilik bildirimi</h1>
        <p>Bu sayfa Film Diary'nin hesap ve içerik özelliklerinde hangi verilerin kullanıldığını açıklar.</p>
        <section><h2>Hesap ve kişisel kayıtlar</h2><p>Hesap oluştururken kullanıcı adı, görünen ad, e-posta ve parola alınır. Parola düz metin olarak değil, doğrulama için hash biçiminde saklanır. Favoriler, listeler, puanlar, yorumlar, takip kayıtları ve tercihler hizmetin işlevlerini sağlamak için kullanılır.</p></section>
        <section><h2>Profil ve paylaşımlar</h2><p>Kullanıcı adı, görünen ad, profil açıklaması, fotoğraf, öne çıkarılan favoriler ve yorumlar herkese açık olabilir. Ayarlardan aramada görünürlüğünü ve desteklenen koleksiyonlarının paylaşımını değiştirebilirsin. Paylaşım bağlantısı oluşturduğun listeler bağlantıya erişen kişilerce görüntülenebilir.</p></section>
        <section><h2>Oturum ve harici veri kaynakları</h2><p>Oturum çerezleri giriş durumunu ve istek doğrulamasını sağlar. Görünüm tercihleri tarayıcıda da saklanabilir. Film ve dizi bilgileri TMDB'den, platform bilgileri JustWatch'tan gelir; görseller harici sunuculardan yüklenebilir.</p></section>
        <section><h2>Verilerini yönet</h2><p>Hesabında bulunan kişisel kayıtları JSON olarak indirebilir veya hesabını parola doğrulamasıyla silebilirsin. Önceden oluşturulmuş moderasyon kararlarının kayıtları otomatik hesap silme işleminden ayrı tutulur.</p><Link to="/settings/data">Verilerim</Link></section>
        <section><h2>Gizlilik tercihleri</h2><p>Profil görünürlüğü ayarlarını <Link to="/settings/privacy">Gizlilik ayarları</Link> bölümünden yönetebilirsin.</p></section>
    </article>;
}
