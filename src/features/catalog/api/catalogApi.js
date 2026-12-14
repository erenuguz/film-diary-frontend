import {getJson} from '@/api/httpClient';
import {buildDiscoverQuery} from './buildDiscoverQuery';

export function getMovieDetails(tmdbId, options) {
    return getJson(`/api/catalog/tmdb/movies/${tmdbId}`, options);
}

export function getMovieCollection(collectionId, options) {
    return getJson(`/api/catalog/tmdb/movies/collections/${collectionId}`, options);
}

export function getPopularMovies(page = 1, options) {
    return getJson(`/api/catalog/tmdb/movies/popular?page=${page}`, options);
}

export function searchMovies(query, page = 1, options) {
    const params = new URLSearchParams({query, page: String(page)});
    return getJson(`/api/catalog/tmdb/movies/search?${params}`, options);
}

export function getMovieGenres(options) {
    return getJson('/api/catalog/tmdb/movies/genres', options);
}

export function discoverMovies(filters = {}, options) {
    const params = buildDiscoverQuery(filters);
    return getJson(`/api/catalog/tmdb/movies/discover?${params}`, options);
}

export function getSeriesDetails(tmdbId, options) {
    return getJson(`/api/catalog/tmdb/series/${tmdbId}`, options);
}

export function getSeriesSeason(tmdbId, seasonNumber, options) {
    return getJson(`/api/catalog/tmdb/series/${tmdbId}/seasons/${seasonNumber}`, options);
}

export function getPopularSeries(page = 1, options) {
    return getJson(`/api/catalog/tmdb/series/popular?page=${page}`, options);
}

export function searchSeries(query, page = 1, options) {
    const params = new URLSearchParams({query, page: String(page)});
    return getJson(`/api/catalog/tmdb/series/search?${params}`, options);
}

export function getSeriesGenres(options) {
    return getJson('/api/catalog/tmdb/series/genres', options);
}

export function discoverSeries(filters = {}, options) {
    const params = buildDiscoverQuery(filters);
    return getJson(`/api/catalog/tmdb/series/discover?${params}`, options);
}
export function getCardCredits(contentType, id, options) {
    const resource = contentType === 'series' ? 'series' : 'movies';
    return getJson(`/api/catalog/tmdb/${resource}/${id}/credits`, options);
}
