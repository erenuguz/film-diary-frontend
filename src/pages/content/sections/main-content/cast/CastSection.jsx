import CastList from './cast-list/CastList';
import './CastSection.css';

function getCastMessage(loading, failed) {
    if (loading) return 'Oyuncular yükleniyor…';
    if (failed) return 'Oyuncu bilgileri alınamadı.';
    return 'Oyuncu bilgisi bulunamadı.';
}

export default function CastSection({cast = [], loading, failed}) {
    return (
        <section className="detail-cast-section" id="detail-cast" aria-labelledby="detail-cast-title">
            <header>
                <h2 id="detail-cast-title">Oyuncular</h2>
            </header>
            {cast.length > 0 ? (
                <CastList cast={cast} />
            ) : (
                <p className="detail-cast__message" role={failed ? 'alert' : 'status'}>
                    {getCastMessage(loading, failed)}
                </p>
            )}
        </section>
    );
}
