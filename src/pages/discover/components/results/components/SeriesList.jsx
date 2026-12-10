import SeriesCard from '@/components/ui/series-card/SeriesCard';
import SeriesHorizontalCard from '@/components/ui/series-horizontal-card/SeriesHorizontalCard';
import './SeriesList.css';

export default function SeriesList({series, view = 'grid'}) {
    const Card = view === 'list' ? SeriesHorizontalCard : SeriesCard;

    return (
        <div
            className={`discover-series-list${
                view === 'list' ? ' discover-series-list--list' : ''
            }`}
        >
            {series.map((item) => (
                <Card key={item.id} series={item} />
            ))}
        </div>
    );
}
