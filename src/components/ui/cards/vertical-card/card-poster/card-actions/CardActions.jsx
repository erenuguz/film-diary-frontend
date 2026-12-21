import Button from '@/components/ui/button/Button';

export default function CardActions({href, listed, onListToggle}) {
    return (
        <div className="vertical-poster__actions">
            <Button
                size="small"
                aria-pressed={listed}
                onClick={onListToggle}
                disabled={!onListToggle}
            >
                {listed ? '✓ Listende' : 'Listene ekle'}
            </Button>
            <Button href={href} variant="secondary" size="small">
                Detay
            </Button>
        </div>
    );
}
