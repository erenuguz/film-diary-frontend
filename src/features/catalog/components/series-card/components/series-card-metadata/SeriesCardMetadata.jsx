import CardMetadata from '../../../card-metadata/CardMetadata';

export default function SeriesCardMetadata({series, numberOfSeasons, showEpisodes}) {
    const startYear = series.firstAirDate?.slice(0, 4);
    const endYear = series.lastAirDate?.slice(0, 4);
    let years = startYear || '—';

    if (startYear && series.status === 'Returning Series') {
        years = `${startYear}–`;
    } else if (startYear && endYear && ['Ended', 'Canceled'].includes(series.status)) {
        years = `${startYear}–${endYear}`;
    }

    return (
        <CardMetadata
            items={[
                years,
                numberOfSeasons > 0 ? `${numberOfSeasons} sezon` : '',
                showEpisodes && series.numberOfEpisodes > 0 ? `${series.numberOfEpisodes} bölüm` : '',
            ]}
            genres={series.genres}
        />
    );
}
