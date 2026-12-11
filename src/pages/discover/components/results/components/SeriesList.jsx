import SeriesCard from '@/components/ui/series-card/SeriesCard';

import './SeriesList.css';

export default function SeriesList({series, view = 'grid'}) {
    return (
        <div
            className={`discover-series-list${
                view === 'list' ? ' discover-series-list--list' : ''
            }`}
        >
            {series.map((item) => (
                <SeriesCard
                    key={item.id}
                    series={item}
                    variant={view === 'list' ? 'horizontal' : 'vertical'}
                />
            ))}
        </div>
    );
}
