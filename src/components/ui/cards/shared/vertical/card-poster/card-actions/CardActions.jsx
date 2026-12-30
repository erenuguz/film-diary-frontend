import Button from '@/components/ui/button/Button';
import WatchlistButton from '@/features/watchlist/components/watchlist-button/WatchlistButton';

export default function CardActions({href, mediaType, tmdbId}) {
    return (
        <div className="vertical-poster__actions">
            <WatchlistButton
                mediaType={mediaType}
                tmdbId={tmdbId}
                addLabel="Listene ekle"
                removeLabel="✓ Listende"
            />
            <Button href={href} variant="secondary" size="small">
                Detay
            </Button>
        </div>
    );
}
