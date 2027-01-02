import {useDocumentTitle} from '@/hooks/useDocumentTitle';
import {Link} from 'react-router';
import './AboutPage.css';

export default function AboutPage() {
    useDocumentTitle('Hakkında');
    return (
        <article className="about-page">
            <h1>Film Diary hakkında</h1>
            <p>Film Diary, keşfettiğin film ve dizileri düzenlemek için geliştirilmiş bir bitirme projesi.</p>
            <section>
                <h2>Film ve dizi koleksiyonun</h2>
                <p>İzlemek istediklerini kaydedebilir, özel listeler oluşturabilir ve izlediklerini puanlayabilirsin. Film ve dizilerin detay sayfalarında yorumlarını paylaşabilirsin.</p>
            </section>
            <section>
                <h2>Veri kaynakları</h2>
                <p>Film ve dizi bilgileri ile görseller <a href="https://www.themoviedb.org/">TMDB</a> üzerinden sağlanır. Türkiye’deki abonelik platformu bilgileri <a href="https://www.justwatch.com/tr">JustWatch</a> kaynaklıdır.</p>
                <a href="https://www.themoviedb.org/" className="about-page__source-logo">
                    <img src="/tmdb-logo.svg" alt="TMDB" width="88" />
                </a>
                <p lang="en">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
            </section>
            <Link className="button button--primary button--medium" to="/discover">Keşfet</Link>
        </article>
    );
}
