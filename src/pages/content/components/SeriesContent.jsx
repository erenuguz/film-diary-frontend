import {useSeriesDetails} from '@/features/catalog/hooks/useSeriesDetails';
import ContentSummary from './content-summary/ContentSummary';
import ContentDetails from './content-details/ContentDetails';

export default function SeriesContent({tmdbId}) {
    const {series, loading, error} = useSeriesDetails(tmdbId);

    if (loading || error) {
        return (
            <ContentSummary
                message={error ? `Dizi bilgileri getirilemedi. ${error}` : 'Dizi yükleniyor...'}
                failed={Boolean(error)}
            />
        );
    }

    const startYear = series.firstAirDate?.slice(0, 4);
    const endYear = series.lastAirDate?.slice(0, 4);
    const ended = ['Ended', 'Canceled'].includes(series.status);
    const years = startYear && ended && endYear && endYear !== startYear
        ? `${startYear}–${endYear}`
        : startYear;
    const statusLabels = {
        'Returning Series': 'Devam ediyor',
        Ended: 'Final yaptı',
        Canceled: 'İptal edildi',
        'In Production': 'Yapım aşamasında',
        Planned: 'Planlanıyor',
    };

    const metadata = [
        years,
        series.numberOfSeasons > 0 ? `${series.numberOfSeasons} sezon` : null,
        series.numberOfEpisodes > 0 ? `${series.numberOfEpisodes} bölüm` : null,
        statusLabels[series.status],
    ].filter(Boolean);

    const content = {
        ...series,
        metadata,
    };

    return (
        <>
            <ContentSummary content={content} contentType="series" />
            <ContentDetails contentType="series" rating={content.rating} voteCount={content.voteCount} />
        </>
    );
}
