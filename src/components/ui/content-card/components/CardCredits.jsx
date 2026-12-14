import './CardCredits.css';

function formatRuntime(minutes) {
    if (!Number.isInteger(minutes) || minutes <= 0) return null;
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    return [hours ? `${hours} sa` : '', remainder ? `${remainder} dk` : '']
        .filter(Boolean)
        .join(' ');
}

export default function CardCredits({contentType, credits, failed}) {
    const label = contentType === 'series' ? 'Yaratıcı' : 'Yönetmen';
    const leadNames = credits?.leadNames?.join(', ');
    const runtime = formatRuntime(credits?.runtime);
    const cast = credits?.cast?.slice(0, 4) ?? [];
    return (
        <div className="card-credits">
            {failed && <p>Oyuncu bilgileri alınamadı.</p>}

            {(leadNames || runtime) && (
                <p>
                    {leadNames && (
                        <>
                            <strong>{label}:</strong> {leadNames}
                        </>
                    )}
                    {leadNames && runtime && ' · '}
                    {runtime}
                </p>
            )}

            {cast.length > 0 && (
                <ul className="card-credits__cast" aria-label="Oyuncular">
                    {cast.map((actor) => (
                        <li key={actor.id} className="card-credits__actor">
                            {actor.profileUrl ? (
                                <img
                                    src={actor.profileUrl}
                                    alt=""
                                    loading="lazy"
                                />
                            ) : (
                                <span
                                    className="card-credits__avatar"
                                    aria-hidden="true"
                                />
                            )}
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
        </div>
    );
}
