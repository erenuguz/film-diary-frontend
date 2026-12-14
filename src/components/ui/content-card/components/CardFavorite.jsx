import './CardFavorite.css';

export default function CardFavorite({title, selected, onToggle}) {
    return (
        <button
            className="content-card-favorite"
            type="button"
            aria-label={`${title} favori seçimi`}
            title="Bu tarayıcıya kaydedilir"
            aria-pressed={selected}
            onClick={onToggle}
        >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
        </button>
    );
}
