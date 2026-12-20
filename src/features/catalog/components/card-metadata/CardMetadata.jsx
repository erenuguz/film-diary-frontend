import './CardMetadata.css';

export default function CardMetadata({items, genres}) {
    const facts = items.filter(Boolean).join(' · ');
    const genreLabel = genres?.filter(Boolean).slice(0, 2).join(' · ');

    return (
        <div className="content-card-metadata">
            <p title={facts}>{facts}</p>
            {genreLabel && <p className="content-card-metadata__genres" title={genreLabel}>{genreLabel}</p>}
        </div>
    );
}
