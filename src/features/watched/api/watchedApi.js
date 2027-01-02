import {getJson, requestJson} from '@/api/httpClient';

const root = '/api/watched';

export function getWatched({signal} = {}) {
    return getJson(root, {signal});
}

export function updateWatched(mediaType, tmdbId, saved, signal) {
    return requestJson(`${root}/${mediaType}/${tmdbId}`, {
        method: saved ? 'PUT' : 'DELETE', signal, csrf: true,
        messages: {401: 'Devam etmek için tekrar giriş yap.'},
        fallback: 'İzleme durumu güncellenemedi. Tekrar dene.',
    });
}
