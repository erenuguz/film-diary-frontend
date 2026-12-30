import Button from '@/components/ui/button/Button';
import ListPicker from '@/features/lists/components/list-picker/ListPicker';

export default function CardPanelActions({href, mediaType, tmdbId, posterUrl}) {
    return (
        <div className="card-side-panel__actions">
            <ListPicker
                mediaType={mediaType}
                tmdbId={tmdbId}
                className="card-side-panel__list-button"
                variant="secondary"
                posterUrl={posterUrl}
            />

            <Button href={href} size="small" variant="secondary">
                Detay
            </Button>
        </div>
    );
}
