import CatalogCard from '@/features/catalog/CatalogCard';

import '../DiscoverContentGrid.css';

export default function SeriesList({series, view = 'grid'}) {
    return (
        <div
            className={`discover-content-grid discover-series-list${
                view === 'list' ? ' discover-content-grid--list discover-series-list--list' : ''
            }`}
        >
            {series.map((item) => (
                <CatalogCard
                    key={item.id}
                    content={item}
                    contentType="series"
                    variant={view === 'list' ? 'horizontal' : 'vertical'}
                />
            ))}
        </div>
    );
}
