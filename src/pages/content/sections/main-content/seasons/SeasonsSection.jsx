import SeasonEpisodes from './season-episodes/SeasonEpisodes';
import './SeasonsSection.css';

export default function SeasonsSection({seasons, selectedNumber, onSeasonChange, episodes, loading, failed, retry}) {
    return (
        <section className="detail-seasons-section" id="detail-seasons" aria-labelledby="detail-seasons-title">
            <header>
                <h2 id="detail-seasons-title">Sezonlar ve Bölümler</h2>
            </header>
            {selectedNumber === undefined ? (
                <p className="detail-seasons__message">Sezon bilgisi bulunamadı.</p>
            ) : (
                <div className="detail-seasons">
                    <div className="detail-seasons__tabs" role="group" aria-label="Sezon seçimi">
                        {seasons.map(({number, title}) => (
                            <button
                                key={number}
                                type="button"
                                aria-pressed={number === selectedNumber}
                                onClick={() => onSeasonChange(number)}
                            >
                                {number === 0 ? title || 'Özel bölümler' : `${number}. Sezon`}
                            </button>
                        ))}
                    </div>
                    <SeasonEpisodes episodes={episodes} loading={loading} failed={failed} retry={retry} />
                </div>
            )}
        </section>
    );
}
