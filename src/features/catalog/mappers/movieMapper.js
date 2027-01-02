export function toMovie(movie) {
    return {
        id: movie.tmdbId,
        title: movie.title,
        originalTitle: movie.originalTitle,
        overview: movie.overview,
        posterUrl: movie.posterUrl,
        backdropUrl: movie.backdropUrl ?? null,
        releaseDate: movie.releaseDate,
        runtime: movie.runtime,
        collectionId: movie.collectionId ?? null,
        genres: movie.genres ?? [],
        rating: movie.tmdbRating,
        voteCount: movie.tmdbVoteCount ?? 0,
    };
}
