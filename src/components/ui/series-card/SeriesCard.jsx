import CatalogCard from '@/features/catalog/components/CatalogCard';
import SeriesCardMetadata from './components/series-card-metadata/SeriesCardMetadata';
import SeriesCardStatus from './components/series-card-status/SeriesCardStatus';

export default function SeriesCard({series, variant = 'vertical'}) {
    return (
        <CatalogCard
            content={series}
            href={`/series/${series.id}`}
            contentType="series"
            variant={variant}
            metadata={<SeriesCardMetadata series={series} />}
            status={<SeriesCardStatus status={series.status} />}
        />
    );
}
