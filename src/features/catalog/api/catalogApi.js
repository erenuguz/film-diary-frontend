import {getJson} from '@/api/httpClient';

export function getMovieDetails(tmdbId) {
    return getJson(`/api/catalog/tmdb/movies/${tmdbId}`);
}

export function getPopularMovies(page = 1) {
    return getJson(`/api/catalog/tmdb/movies/popular?page=${page}`);
}
export function searchMovies(query, page = 1) {
    const params = new URLSearchParams({
        query,
        page: String(page),
    });

    return getJson(`/api/catalog/tmdb/movies/search?${params}`);
}
export function getSeriesDetails(tmdbId) {
    return getJson(`/api/catalog/tmdb/series/${tmdbId}`);
}
export function searchSeries(query, page = 1) {
    const params = new URLSearchParams({
        query,
        page: String(page),
    });

    return getJson(`/api/catalog/tmdb/series/search?${params}`);
}
export function getPopularSeries(page = 1) {
    return getJson(`/api/catalog/tmdb/series/popular?page=${page}`);
}
