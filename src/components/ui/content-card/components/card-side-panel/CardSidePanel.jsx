import Button from '@/components/ui/button/Button';
import CardProviders from '../card-providers/CardProviders';
import './CardSidePanel.css';

const numberFormat = new Intl.NumberFormat('tr-TR');
const ratingFormat = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
});

export default function CardSidePanel({
    content,
    href,
    listed,
    onListToggle,
    providers = [],
}) {
    const hasRating = content.voteCount > 0 && Number.isFinite(content.rating);

    return (
        <div className="card-side-panel">
            {hasRating ? (
                <div className="card-side-panel__rating">
                    <p>
                        <strong>{ratingFormat.format(content.rating)}</strong> /
                        10
                    </p>
                    <p>
                        {numberFormat.format(content.voteCount)} değerlendirme
                    </p>
                </div>
            ) : (
                <p className="card-side-panel__rating">Henüz puan yok</p>
            )}
            <CardProviders providers={providers} />
            <div className="card-side-panel__actions">
                <Button
                    size="small"
                    variant={listed ? 'secondary' : 'primary'}
                    title="Bu tarayıcıya kaydedilir"
                    aria-pressed={listed}
                    onClick={onListToggle}
                >
                    {listed ? 'Listemde' : '+ Listeme ekle'}
                </Button>

                <Button href={href} size="small" variant="secondary">
                    Detay
                </Button>
            </div>
        </div>
    );
}
