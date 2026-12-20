import CatalogCard from '../CatalogCard';
import SeriesCardMetadata from './components/series-card-metadata/SeriesCardMetadata';
import SeriesCardStatus from './components/series-card-status/SeriesCardStatus';

export default function SeriesCard({series, variant = 'vertical'}) {
    return (
        <CatalogCard
            content={series}
            href={`/series/${series.id}`}
            contentType="series"
            variant={variant}
            renderMetadata={(details) => (
                <SeriesCardMetadata
                    series={series}
                    numberOfSeasons={series.numberOfSeasons > 0 ? series.numberOfSeasons : details?.numberOfSeasons}
                    showEpisodes={variant === 'horizontal'}
                />
            )}
            status={variant === 'horizontal' ? <SeriesCardStatus status={series.status} /> : null}
        />
    );
}
