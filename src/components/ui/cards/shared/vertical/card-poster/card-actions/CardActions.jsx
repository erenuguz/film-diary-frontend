import Button from '@/components/ui/button/Button';
import ListPicker from '@/features/lists/components/list-picker/ListPicker';

export default function CardActions({href, mediaType, tmdbId, posterUrl}) {
    return (
        <div className="vertical-poster__actions">
            <ListPicker
                mediaType={mediaType}
                tmdbId={tmdbId}
                posterUrl={posterUrl}
            />
            <Button href={href} variant="secondary" size="small">
                Detay
            </Button>
        </div>
    );
}
