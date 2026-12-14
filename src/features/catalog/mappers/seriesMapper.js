export function toSeries(series) {
    return {
        id: series.tmdbId,
        title: series.title,
        overview: series.overview,
        posterUrl: series.posterUrl,
        backdropUrl: series.backdropUrl ?? null,
        originalTitle: series.originalTitle,
        firstAirDate: series.firstAirDate,
        numberOfSeasons: series.numberOfSeasons,
        numberOfEpisodes: series.numberOfEpisodes,
        seasons: series.seasons ?? [],
        genres: series.genres ?? [],
        lastAirDate: series.lastAirDate,
        status: series.status,
        rating: series.tmdbRating ?? 0,
        voteCount: series.tmdbVoteCount ?? 0,
    };
}
