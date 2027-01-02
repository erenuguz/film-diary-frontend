import {getJson, requestJson} from '@/api/httpClient';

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

function writeComment(path, method, payload, signal, fallback) {
    return requestJson(path, {
        method, json: payload ?? undefined, signal, csrf: true, fallback,
        messages: {
            401: 'Devam etmek için tekrar giriş yap.',
            404: 'Yorum artık erişilebilir değil.',
        },
    });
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

export function getModerationHistory(before, signal) {
    return getPage('/api/moderation/history', {before, signal});
}

export function resolveReport(id, remove, signal, note) {
    const route = `/api/moderation/reports/${id}`;
    return writeComment(remove ? route : route + '/dismiss', remove ? 'DELETE' : 'POST', note ? {note} : null, signal,
        'Bildirim işlenemedi. Tekrar dene.');
}
