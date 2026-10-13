import SeriesCard from '@/components/ui/series-card/SeriesCard';
import './SeriesList.css';

export default function SeriesList({series}) {
    return (
        <div className="discover-series-list">
            {series.map((item) => (
                <SeriesCard key={item.id} series={item} />
            ))}
        </div>
    );
}
