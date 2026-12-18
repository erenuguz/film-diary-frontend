import {getJson} from '@/api/httpClient';
import {buildDiscoverQuery} from './buildDiscoverQuery';

async function getPage(url, options) {
    const data = await getJson(url, options);
    if (!Array.isArray(data?.items) || !Number.isInteger(data?.totalPages) || !Number.isInteger(data?.totalResults)) {
        throw new Error('Katalogdan geçersiz bir sonuç geldi.');
    }

    return {...data, items: data.items.filter((item) => Number.isInteger(item?.tmdbId) && item.tmdbId > 0)};
}

async function getGenres(url, options) {
    const data = await getJson(url, options);
    if (!Array.isArray(data)) throw new Error('Tür listesi alınamadı.');
    return data.filter((item) => Number.isInteger(item?.id) && typeof item.name === 'string');
}

export function getMovieDetails(tmdbId, options) {
    return getJson(`/api/catalog/tmdb/movies/${tmdbId}`, options);
}

export function getMovieCollection(collectionId, options) {
    return getJson(`/api/catalog/tmdb/movies/collections/${collectionId}`, options);
}

export function getPopularMovies(page = 1, options) {
    return getPage(`/api/catalog/tmdb/movies/popular?page=${page}`, options);
}

export function searchMovies(query, page = 1, options) {
    const params = new URLSearchParams({query, page: String(page)});
    return getPage(`/api/catalog/tmdb/movies/search?${params}`, options);
}

export function getMovieGenres(options) {
    return getGenres('/api/catalog/tmdb/movies/genres', options);
}

export function discoverMovies(filters = {}, options) {
    const params = buildDiscoverQuery(filters);
    return getPage(`/api/catalog/tmdb/movies/discover?${params}`, options);
}

export function getSeriesDetails(tmdbId, options) {
    return getJson(`/api/catalog/tmdb/series/${tmdbId}`, options);
}

export function getSeriesSeason(tmdbId, seasonNumber, options) {
    return getJson(`/api/catalog/tmdb/series/${tmdbId}/seasons/${seasonNumber}`, options);
}

export function searchSeries(query, page = 1, options) {
    const params = new URLSearchParams({query, page: String(page)});
    return getPage(`/api/catalog/tmdb/series/search?${params}`, options);
}

export function getSeriesGenres(options) {
    return getGenres('/api/catalog/tmdb/series/genres', options);
}

export function discoverSeries(filters = {}, options) {
    const params = buildDiscoverQuery(filters);
    return getPage(`/api/catalog/tmdb/series/discover?${params}`, options);
}
export function getCardCredits(contentType, id, options) {
    const resource = contentType === 'series' ? 'series' : 'movies';
    return getJson(`/api/catalog/tmdb/${resource}/${id}/credits`, options);
}

export async function getSimilarContent(contentType, id, options) {
    const resource = contentType === 'series' ? 'series' : 'movies';
    const items = await getJson(`/api/catalog/tmdb/${resource}/${id}/similar`, options);
    if (!Array.isArray(items)) throw new Error('Benzer içerik listesi alınamadı.');
    return items;
}
