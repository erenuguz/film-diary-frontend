import {getJson} from '../../../api/httpClient.js';

export function getCardCredits(contentType, id, signal) {
    const resource = contentType === 'series' ? 'series' : 'movies';
    return getJson(`/api/catalog/tmdb/${resource}/${id}/credits`, {signal});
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
