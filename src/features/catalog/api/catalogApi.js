import {getJson} from '../../../api/httpClient.js';
import {toMovie} from '../mappers/movieMapper.js';
import {toSeries} from '../mappers/seriesMapper.js';
import {buildDiscoverQuery} from './buildDiscoverQuery.js';

export async function getPopularMovies(signal) {
    const data = await getJson('/api/catalog/tmdb/movies/popular?page=1', {signal});

    if (!Array.isArray(data?.items)) {
        throw new Error('Film listesi okunamadı.');
    }

    return data.items
        .filter((movie) => Number.isInteger(movie?.tmdbId) && movie.tmdbId > 0)
        .map(toMovie);
}

export async function getMovieDetails(id, signal) {
    const movie = await getJson(`/api/catalog/tmdb/movies/${id}`, {signal});

    if (movie?.tmdbId !== id || typeof movie.title !== 'string') {
        throw new Error('Film detayı okunamadı.');
    }

    return toMovie(movie);
}

export async function getDiscoverResults({category, query = '', page = 1, signal, ...filters} = {}) {
    const isSeries = category === 'series';
    const resource = isSeries ? 'series' : 'movies';
    const searchTerm = query.trim();
    const action = searchTerm ? 'search' : 'discover';
    const params = searchTerm
        ? new URLSearchParams({query: searchTerm, page: String(page)})
        : buildDiscoverQuery({...filters, page});

    const data = await getJson(`/api/catalog/tmdb/${resource}/${action}?${params}`, {signal});

    if (
        !Array.isArray(data?.items) ||
        !Number.isInteger(data.totalResults) ||
        !Number.isInteger(data.totalPages)
    ) {
        throw new Error('Keşfet sonuçları okunamadı.');
    }

    return {
        totalResults: data.totalResults,
        totalPages: data.totalPages,
        items: data.items
            .filter((item) => Number.isInteger(item?.tmdbId) && item.tmdbId > 0)
            .map(isSeries ? toSeries : toMovie),
    };
}

export async function getDiscoverGenres(category, signal) {
    const resource = category === 'series' ? 'series' : 'movies';
    const genres = await getJson(`/api/catalog/tmdb/${resource}/genres`, {signal});

    if (!Array.isArray(genres)) {
        throw new Error('Tür listesi alınamadı.');
    }

    return genres.filter((genre) => Number.isInteger(genre?.id) && typeof genre.name === 'string');
}

export async function getSeriesDetails(id, signal) {
    const series = await getJson(`/api/catalog/tmdb/series/${id}`, {signal});

    if (series?.tmdbId !== id || typeof series.title !== 'string') {
        throw new Error('Dizi detayı okunamadı.');
    }

    return toSeries(series);
}

export function getCardCredits(contentType, id, signal) {
    const resource = contentType === 'series' ? 'series' : 'movies';
    return getJson(`/api/catalog/tmdb/${resource}/${id}/credits`, {signal});
}

export async function getMovieCollection(collectionId, signal) {
    const collection = await getJson(`/api/catalog/tmdb/movies/collections/${collectionId}`, {signal});

    if (!Array.isArray(collection?.movies)) {
        throw new Error('Film serisi okunamadı.');
    }

    return {
        title: collection.title,
        movies: collection.movies.filter((movie) =>
            Number.isInteger(movie?.id) && movie.id > 0 && typeof movie.title === 'string',
        ),
    };
}

export async function getSimilarContent(contentType, id, signal) {
    const resource = contentType === 'series' ? 'series' : 'movies';
    const items = await getJson(`/api/catalog/tmdb/${resource}/${id}/similar`, {signal});

    if (!Array.isArray(items)) {
        throw new Error('Benzer içerik listesi okunamadı.');
    }

    return items.filter((item) =>
        Number.isInteger(item?.id) && item.id > 0 && item.id !== id && typeof item.title === 'string',
    );
}

export async function getSeriesSeason(seriesId, seasonNumber, signal) {
    const data = await getJson(`/api/catalog/tmdb/series/${seriesId}/seasons/${seasonNumber}`, {signal});

    if (data?.seasonNumber !== seasonNumber || !Array.isArray(data.episodes)) {
        throw new Error('Sezon bilgisi okunamadı.');
    }

    return data.episodes.filter((episode) =>
        Number.isInteger(episode?.id) && episode.id > 0 && Number.isInteger(episode.number),
    );
}
