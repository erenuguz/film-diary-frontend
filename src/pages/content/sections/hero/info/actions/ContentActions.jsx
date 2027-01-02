import Button from '@/components/ui/button/Button';
import ListPicker from '@/features/lists/components/list-picker/ListPicker';
import WatchedButton from '@/features/watched/components/watched-button/WatchedButton';
import './ContentActions.css';

export default function ContentActions({mediaType, tmdbId, posterUrl}) {
    return (
        <div className="content-actions">
            <Button size="small" disabled>
                <span aria-hidden="true">▶</span> Fragmanı izle
            </Button>
            <ListPicker mediaType={mediaType} tmdbId={tmdbId} posterUrl={posterUrl} variant="secondary" />
            <WatchedButton key={`${mediaType}:${tmdbId}`} mediaType={mediaType} tmdbId={tmdbId} />
            <Button size="small" variant="secondary" className="content-actions__icon" aria-label="Favorilere ekle" disabled>
                <span aria-hidden="true">♡</span>
            </Button>
            <Button size="small" variant="secondary" className="content-actions__icon" aria-label="Paylaş" disabled>
                <span aria-hidden="true">↗</span>
            </Button>
        </div>
    );
}
