export function toMovie(movie) {
    return {
        id: movie.tmdbId,
        title: movie.title,
        overview: movie.overview,
        posterUrl: movie.posterUrl,
        originalTitle: movie.originalTitle,
        releaseDate: movie.releaseDate,
        runtime: movie.runtime,
        genres: movie.genres ?? [],
        rating: movie.tmdbVoteCount >= 0 ? movie.tmdbRating : null,
        voteCount: movie.tmdbVoteCount ?? 0,
    };
}
