import Button from '@/components/ui/button/Button';

export default function CardFavorite({title, favorite, onToggle}) {
    return (
        <Button
            variant="ghost"
            className="vertical-poster__favorite"
            aria-label={`${title} favori seçimi`}
            aria-pressed={favorite}
            onClick={onToggle}
            disabled={!onToggle}
        >
            <svg viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
        </Button>
    );
}
