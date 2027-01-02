import {getJson, requestJson} from '@/api/httpClient';

const root = '/api/favorites';

export function getFavorites({signal} = {}) {
    return getJson(root, {signal});
}

export function updateFavorite(mediaType, tmdbId, saved, signal) {
    return requestJson(`${root}/${mediaType}/${tmdbId}`, {
        method: saved ? 'PUT' : 'DELETE', signal, csrf: true,
        messages: {401: 'Devam etmek için tekrar giriş yap.'},
        fallback: 'Favori güncellenemedi. Tekrar dene.',
    });
}
