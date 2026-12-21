import Button from '@/components/ui/button/Button';

export default function CardPanelActions({href, listed, onListToggle}) {
    return (
        <div className="card-side-panel__actions">
            <Button
                className="card-side-panel__list-button"
                size="small"
                variant="secondary"
                disabled={!onListToggle}
                aria-pressed={onListToggle ? Boolean(listed) : undefined}
                onClick={onListToggle}
            >
                {listed ? 'Listemde' : 'Listeme ekle'}
            </Button>

            <Button href={href} size="small" variant="secondary">
                Detay
            </Button>
        </div>
    );
}
