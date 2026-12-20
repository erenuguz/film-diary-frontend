import './CardCredits.css';

export default function CardCredits({contentType, credits, failed}) {
    const label = contentType === 'series' ? 'Yaratıcı' : 'Yönetmen';
    const leadNames = credits?.leadNames?.join(', ');
    const cast = credits?.cast?.slice(0, 4) ?? [];

    if (!failed && !leadNames && cast.length === 0) return null;

    return (
        <div className="card-credits">
            {failed && <p>Oyuncu bilgileri alınamadı.</p>}

            {cast.length > 0 && (
                <ul className="card-credits__cast" aria-label="Oyuncular">
                    {cast.map((actor) => (
                        <li key={actor.id} className="card-credits__actor">
                            <span className="card-credits__avatar" aria-hidden="true">
                                {actor.name.trim()[0]?.toLocaleUpperCase('tr-TR')}
                                {actor.profileUrl && (
                                    <img
                                        key={actor.profileUrl}
                                        src={actor.profileUrl}
                                        alt=""
                                        loading="lazy"
                                        decoding="async"
                                        onError={(event) => { event.currentTarget.hidden = true; }}
                                    />
                                )}
                            </span>
                            <div>
                                <strong>{actor.name}</strong>
                                {actor.character && (
                                    <span>{actor.character}</span>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            {leadNames && <p><strong>{label}:</strong> {leadNames}</p>}
        </div>
    );
}
