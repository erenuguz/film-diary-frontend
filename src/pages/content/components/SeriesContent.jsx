import {useSeriesDetails} from '@/features/catalog/hooks/useSeriesDetails';
import ContentSummary from './content-summary/ContentSummary';

export default function SeriesContent({tmdbId}) {
    const {series, loading, error} = useSeriesDetails(tmdbId);

    if (loading) {
        return (
            <p id="content-title" role="status">
                Dizi yükleniyor...
            </p>
        );
    }

    if (error) {
        return (
            <p id="content-title" role="alert">
                Dizi bilgileri getirilemedi. {error}
            </p>
        );
    }

    const year = series.firstAirDate?.slice(0, 4);

    const metadata = [
        year,
        series.numberOfSeasons > 0 ? `${series.numberOfSeasons} sezon` : null,
        series.numberOfEpisodes > 0 ? `${series.numberOfEpisodes} bölüm` : null,
        ...series.genres,
    ].filter(Boolean);

    const content = {
        ...series,
        typeLabel: 'Dizi',
        metadata,
    };

    return <ContentSummary content={content} />;
}
