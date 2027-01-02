import {getJson, requestJson} from '@/api/httpClient';

export function getRatings({signal}) {
    return getJson('/api/ratings', {signal});
}

export function updateRating(mediaType, tmdbId, score, signal) {
    return requestJson(`/api/ratings/${mediaType}/${tmdbId}`, {
        method: score === null ? 'DELETE' : 'PUT',
        json: score === null ? undefined : {score}, signal, csrf: true,
        messages: {401: 'Devam etmek için tekrar giriş yap.'},
        fallback: 'Puan güncellenemedi. Tekrar dene.',
    });
}
