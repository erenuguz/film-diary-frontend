import './CardPlatforms.css';

export default function CardPlatforms({credits, failed, showTitle = true}) {
    const providers = credits?.providers ?? [];
    const status = failed ? 'Platform bilgisi alınamadı.'
        : credits ? 'Türkiye için abonelik kaydı yok.' : 'Platformlar yükleniyor…';

    return (
        <div className="card-side-panel__platforms" data-show-title={showTitle}>
            {showTitle && <p className="card-side-panel__platform-title">Nerede izlenir?</p>}
            {providers.length > 0 ? (
                <ul aria-label="Türkiye’de abonelikle izlenebilen platformlar" tabIndex={0}>
                    {providers.map(({id, name, logoUrl}) => (
                        <li key={id} title={name}>
                            {logoUrl ? (
                                <img src={logoUrl} alt={name} loading="lazy" />
                            ) : (
                                <span>{name}</span>
                            )}
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="card-side-panel__platform-status">{status}</p>
            )}
            {providers.length > 0 && <small>Kaynak: JustWatch</small>}
        </div>
    );
}
