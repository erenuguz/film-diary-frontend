import {getJson, requestJson} from '@/api/httpClient';

const root = '/api/watchlist';

export function getWatchlist({signal} = {}) {
    return getJson(root, {signal});
}

export function updateWatchlist(mediaType, tmdbId, saved, signal) {
    return requestJson(`${root}/${mediaType}/${tmdbId}`, {
        method: saved ? 'PUT' : 'DELETE', signal, csrf: true,
        messages: {401: 'Devam etmek için tekrar giriş yap.'},
        fallback: 'İzleme listesi güncellenemedi. Tekrar dene.',
    });
}
