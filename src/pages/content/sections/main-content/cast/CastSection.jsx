import CastList from './cast-list/CastList';
import './CastSection.css';

export default function CastSection({cast, failed}) {
    return (
        <section className="detail-cast-section" id="detail-cast" aria-labelledby="detail-cast-title">
            <header>
                <h2 id="detail-cast-title">Oyuncular</h2>
            </header>
            {cast?.length ? (
                <CastList cast={cast} />
            ) : (
                <p className="detail-cast__message" role="status">
                    {failed ? 'Oyuncu bilgileri alınamadı.' : cast ? 'Oyuncu bilgisi bulunamadı.' : 'Oyuncular yükleniyor…'}
                </p>
            )}
        </section>
    );
}
