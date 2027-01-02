import {getJson} from '@/api/httpClient';
import {getCsrfHeaders} from '@/features/auth/api/authApi';

const root = '/api/comments';

function getPage(path, {before, focus, sort, signal}) {
    const query = new URLSearchParams();
    if (before) query.set('before', before);
    if (focus) query.set('focus', focus);
    if (sort) query.set('sort', sort);
    return getJson(query.size ? `${path}?${query}` : path, {signal});
}

export function getContentComments(mediaType, tmdbId, page) {
    return getPage(`${root}/${mediaType}/${tmdbId}`, page);
}

export function getMyComments(page) {
    return getPage(root + '/mine', page);
}

async function writeComment(path, method, payload, signal, failureMessage) {
    const requestSignal = AbortSignal.any([signal, AbortSignal.timeout(25_000)]);
    const response = await fetch(path, {
        method,
        signal: requestSignal,
        headers: {
            ...(payload && {'Content-Type': 'application/json'}),
            ...(await getCsrfHeaders({signal: requestSignal})),
        },
        body: payload && JSON.stringify(payload),
    });

    if (!response.ok) {
        if (response.status === 401) throw new Error('Devam etmek için tekrar giriş yap.');
        if (response.status === 404) throw new Error('Yorum artık erişilebilir değil.');
        throw new Error(failureMessage);
    }

    if (response.status !== 204) return response.json();
}

export function postComment(mediaType, tmdbId, fields, signal) {
    return writeComment(`${root}/${mediaType}/${tmdbId}`, 'POST', fields, signal, 'Yorum gönderilemedi.');
}

export function updateComment(id, fields, signal) {
    return writeComment(`${root}/${id}`, 'PATCH', fields, signal, 'Yorum güncellenemedi.');
}

export function deleteComment(id, signal) {
    return writeComment(`${root}/${id}`, 'DELETE', null, signal, 'Yorum silinemedi.');
}

export function voteOnComment(id, value, signal) {
    return writeComment(`${root}/${id}/vote`, 'PUT', {value}, signal, 'Oy kaydedilemedi.');
}

export function reportComment(id, reason, signal) {
    return writeComment(`${root}/${id}/reports`, 'POST', {reason}, signal, 'Bildirim gönderilemedi.');
}

export function getModerationAccess(signal) {
    return getJson('/api/moderation/access', {signal});
}

export function getOpenReports(signal) {
    return getJson('/api/moderation/reports', {signal});
}

export function resolveReport(id, remove, signal) {
    const route = `/api/moderation/reports/${id}`;
    return writeComment(remove ? route : route + '/dismiss', remove ? 'DELETE' : 'POST', null, signal,
        'Bildirim işlenemedi. Tekrar dene.');
}
