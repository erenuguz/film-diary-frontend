export function toMovie(movie) {
    return {
        id: movie.tmdbId,
        title: movie.title,
        overview: movie.overview,
        posterUrl: movie.posterUrl,
    };
}
