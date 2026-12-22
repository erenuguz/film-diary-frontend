import {getJson} from '../../../api/httpClient.js';
import {toMovie} from '../mappers/movieMapper.js';
import {toSeries} from '../mappers/seriesMapper.js';
import {buildDiscoverQuery} from './buildDiscoverQuery.js';
import {getCatalogResource} from './getCatalogResource.js';

export async function getDiscoverResults({category = 'movie', query = '', page = 1, signal, ...filters} = {}) {
    const isSeries = category === 'series';
    const resource = getCatalogResource(category);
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

export async function getDiscoverGenres(category = 'movie', signal) {
    const resource = getCatalogResource(category);
    const genres = await getJson(`/api/catalog/tmdb/${resource}/genres`, {signal});

    if (!Array.isArray(genres)) {
        throw new Error('Tür listesi alınamadı.');
    }

    return genres.filter((genre) => Number.isInteger(genre?.id) && typeof genre.name === 'string');
}
