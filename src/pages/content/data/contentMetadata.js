const seriesStatusLabels = {
    'Returning Series': 'Devam ediyor',
    Ended: 'Final yaptı',
    Canceled: 'İptal edildi',
    'In Production': 'Yapım aşamasında',
    Planned: 'Planlanıyor',
};

export function getMovieMetadata(movie) {
    return [
        movie.releaseDate?.slice(0, 4),
        movie.runtime > 0 ? `${movie.runtime} dakika` : null,
    ].filter(Boolean);
}

export function getSeriesMetadata(series) {
    const startYear = series.firstAirDate?.slice(0, 4);
    const endYear = series.lastAirDate?.slice(0, 4);
    const ended = ['Ended', 'Canceled'].includes(series.status);
    const years = startYear && ended && endYear && endYear !== startYear
        ? `${startYear}–${endYear}`
        : startYear;

    return [
        years,
        series.numberOfSeasons > 0 ? `${series.numberOfSeasons} sezon` : null,
        series.numberOfEpisodes > 0 ? `${series.numberOfEpisodes} bölüm` : null,
        seriesStatusLabels[series.status],
    ].filter(Boolean);
}
