import './WatchProviderList.css';

export default function WatchProviderList({providers, heading}) {
    if (providers.length === 0) return null;

    return (
        <div className="card-providers">
            {heading && <p>{heading}</p>}
            <ul aria-label="Türkiye’de abonelikle izlenebilen platformlar">
                {providers.map(({id, name, logoUrl}) => (
                    <li key={id} title={name}>
                        {logoUrl ? (
                            <img src={logoUrl} alt={name} loading="lazy" />
                        ) : (
                            name
                        )}
                    </li>
                ))}
            </ul>
            <small>Kaynak: JustWatch</small>
        </div>
    );
}
