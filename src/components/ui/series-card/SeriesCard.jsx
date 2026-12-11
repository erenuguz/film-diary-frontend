import ContentCard from '@/components/ui/content-card/ContentCard';
import SeriesCardMetadata from './components/SeriesCardMetadata';
import SeriesCardStatus from './components/SeriesCardStatus';

export default function SeriesCard({series, variant = 'vertical'}) {
    return (
        <ContentCard
            content={series}
            href={`/series/${series.id}`}
            contentType="series"
            variant={variant}
            metadata={<SeriesCardMetadata series={series} />}
            status={<SeriesCardStatus status={series.status} />}
        />
    );
}
