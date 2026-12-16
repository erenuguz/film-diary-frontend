import SeriesCard from '@/features/catalog/components/series-card/SeriesCard';

import '../DiscoverContentGrid.css';

export default function SeriesList({series, view = 'grid'}) {
    return (
        <div
            className={`discover-content-grid discover-series-list${
                view === 'list' ? ' discover-content-grid--list discover-series-list--list' : ''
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
