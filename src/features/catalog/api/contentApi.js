import {getJson} from '../../../api/httpClient.js';
import {getCatalogResource} from './getCatalogResource.js';

export function getCardCredits(contentType, id, signal) {
    const resource = getCatalogResource(contentType);
    return getJson(`/api/catalog/tmdb/${resource}/${id}/credits`, {signal});
}

export async function getSimilarContent(contentType, id, signal) {
    const resource = getCatalogResource(contentType);
    const items = await getJson(`/api/catalog/tmdb/${resource}/${id}/similar`, {signal});

    if (!Array.isArray(items)) {
        throw new Error('Benzer içerik listesi okunamadı.');
    }

    return items.filter((item) =>
        Number.isInteger(item?.id) && item.id > 0 && item.id !== id && typeof item.title === 'string',
    );
}

export function getContentTrailer(contentType, id, signal) {
    const resource = getCatalogResource(contentType);
    return getJson(`/api/catalog/tmdb/${resource}/${id}/trailer`, {signal});
}
