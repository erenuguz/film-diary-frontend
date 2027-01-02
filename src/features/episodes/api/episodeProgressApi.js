import {getJson, requestJson} from '@/api/httpClient';

const root = '/api/episode-progress';

export function getContinueWatching(signal) {
    return getJson(`${root}/continue`, {signal});
}

export function getEpisodeProgress(seriesId, signal) {
    return getJson(`${root}/${seriesId}`, {signal});
}

export function updateEpisodeProgress(seriesId, season, episode, watched, signal, confirmUnknown = false) {
    return requestJson(`${root}/${seriesId}/${season}/${episode}${watched && confirmUnknown ? '?confirmUnknown=true' : ''}`, {
        method: watched ? 'PUT' : 'DELETE', signal, csrf: true,
        messages: {
            401: 'Devam etmek için tekrar giriş yap.',
            400: 'Bu bölüm henüz yayınlanmamış olabilir.',
            404: 'Bu bölüm artık bulunamıyor.',
        },
        fallback: 'Bölüm kaydedilemedi. Tekrar dene.',
    });
}

export function getTrackedSeries(signal) {
    return getJson(`${root}/tracking`, {signal});
}
export function updateTracking(seriesId, preference, signal) {
    return requestJson(`${root}/${seriesId}/tracking`, {method: 'PUT', body: {preference}, csrf: true, signal});
}
export function updateEpisodeBatch(seriesId, fields, signal) {
    return requestJson(`${root}/${seriesId}/batch`, {method: 'POST', body: fields, csrf: true, signal});
}
