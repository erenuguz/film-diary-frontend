import Button from '@/components/ui/button/Button';
import WatchlistButton from '@/features/watchlist/components/watchlist-button/WatchlistButton';

export default function CardPanelActions({href, mediaType, tmdbId}) {
    return (
        <div className="card-side-panel__actions">
            <WatchlistButton
                mediaType={mediaType}
                tmdbId={tmdbId}
                className="card-side-panel__list-button"
                variant="secondary"
                addLabel="Listeme ekle"
                removeLabel="Listemde"
            />

            <Button href={href} size="small" variant="secondary">
                Detay
            </Button>
        </div>
    );
}
