import Button from '@/components/ui/button/Button';
import WatchlistButton from '@/features/watchlist/components/watchlist-button/WatchlistButton';
import './ContentActions.css';

export default function ContentActions({mediaType, tmdbId}) {
    return (
        <div className="content-actions">
            <Button size="small" disabled>
                <span aria-hidden="true">▶</span> Fragmanı izle
            </Button>
            <WatchlistButton mediaType={mediaType} tmdbId={tmdbId} variant="secondary" />
            <Button size="small" variant="secondary" className="content-actions__icon" aria-label="Favorilere ekle" disabled>
                <span aria-hidden="true">♡</span>
            </Button>
            <Button size="small" variant="secondary" className="content-actions__icon" aria-label="Paylaş" disabled>
                <span aria-hidden="true">↗</span>
            </Button>
        </div>
    );
}
