import Button from '@/components/ui/button/Button';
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
    providerList,
}) {
    const hasRating = content.voteCount > 0 && Number.isFinite(content.rating);

    return (
        <div className="card-side-panel">
            {hasRating ? (
                <div className="card-side-panel__rating">
                    <p>
                        <span className="card-side-panel__star" aria-hidden="true">★</span>
                        <strong>{ratingFormat.format(content.rating)}</strong>
                        <span>/ 10</span>
                    </p>
                    <p>
                        {numberFormat.format(content.voteCount)} değerlendirme
                    </p>
                </div>
            ) : (
                <p className="card-side-panel__rating">Henüz puan yok</p>
            )}
            <div className="card-side-panel__actions">
                <Button
                    className="card-side-panel__list-button"
                    size="small"
                    variant="secondary"
                    title="Bu tarayıcıya kaydedilir"
                    aria-pressed={listed}
                    onClick={onListToggle}
                >
                    {listed ? 'Listemde' : 'Listeme ekle'}
                </Button>

                <Button href={href} size="small" variant="secondary">
                    Detay
                </Button>
            </div>
            {providerList}
        </div>
    );
}
