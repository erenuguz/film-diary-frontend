import './DetailSectionNav.css';

export default function DetailSectionNav({hasSeasons}) {
    return (
        <nav className="detail-section-nav" aria-label="Detay bölümleri">
            <ul>
                <li><a href="#detail-overview">Genel Bakış</a></li>
                {hasSeasons && <li><a href="#detail-seasons">Sezonlar</a></li>}
                <li><a href="#detail-cast">Oyuncular ve Ekip</a></li>
                <li><a href="#detail-media">Medya</a></li>
                <li><a href="#detail-comments">Yorumlar</a></li>
                <li><a href="#detail-similar">Benzer İçerikler</a></li>
            </ul>
        </nav>
    );
}
