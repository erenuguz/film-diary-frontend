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
        rating: Number.isFinite(series.tmdbRating) ? series.tmdbRating : null,
        voteCount: series.tmdbVoteCount ?? 0,
    };
}
