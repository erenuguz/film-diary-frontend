import {Link} from 'react-router';
import {useDocumentTitle} from '@/hooks/useDocumentTitle';
import '../about/AboutPage.css';

export default function TermsPage() {
    useDocumentTitle('Kullanım koşulları');
    return <article className="about-page">
        <h1>Kullanım koşulları</h1>
        <section><h2>Hizmetin amacı</h2><p>Film Diary, film ve dizi keşfi, kişisel koleksiyon ve izleme takibi için geliştirilmiştir. Film veya dizi yayın hizmeti sunmaz.</p></section>
        <section><h2>Hesap kullanımı</h2><p>Hesabını güvenli tutman, başkalarının kimliğini taklit etmemen ve başka hesapların verilerine izinsiz erişmeye çalışmaman gerekir.</p></section>
        <section><h2>Yorumlar ve paylaşımlar</h2><p>Yorumlarında taciz, spam, izinsiz kişisel bilgi paylaşımı ve diğer kullanıcılara yönelik tehditlerden kaçın. Spoiler içeren yorumlarda uygun uyarıyı kullan. Bildirilen içerikler incelenebilir ve kaldırılabilir.</p></section>
        <section><h2>Veri kaynakları ve kullanılabilirlik</h2><p>Katalog bilgileri üçüncü taraf kaynaklara bağlıdır ve değişebilir. Bir içeriğin katalogda görünmesi, izlenebileceği veya bir platformda bulunacağı garantisini vermez.</p></section>
        <p><Link to="/privacy">Gizlilik bildirimi</Link> · <Link to="/about">Film Diary hakkında</Link></p>
    </article>;
}
