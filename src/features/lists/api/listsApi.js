import {getJson} from '@/api/httpClient';
import {getCsrfHeaders} from '@/features/auth/api/authApi';

const listsUrl = '/api/lists';

async function mutate(url, method, body, signal) {
    const timeout = AbortSignal.timeout(25_000);
    const requestSignal = AbortSignal.any([signal, timeout]);
    const csrf = await getCsrfHeaders({signal: requestSignal});
    const response = await fetch(url, {
        method,
        signal: requestSignal,
        headers: body === undefined ? csrf : {...csrf, 'Content-Type': 'application/json'},
        body: body === undefined ? undefined : JSON.stringify(body),
    });

    if (!response.ok) {
        const message = response.status === 404
            ? 'Liste bulunamadı.'
            : 'Liste işlemi tamamlanamadı. Tekrar dene.';
        throw new Error(message);
    }

    return response.status === 204 ? undefined : response.json();
}

export function getLists(signal) {
    return getJson(listsUrl, {signal});
}

export function importLists(lists, signal) {
    return mutate(listsUrl + '/import', 'POST', {lists}, signal);
}

export function createList(fields, firstItem, signal) {
    return mutate(listsUrl, 'POST', {...fields, firstItem}, signal);
}

export function editList(id, fields, signal) {
    return mutate(listsUrl + '/' + id, 'PUT', fields, signal);
}

export function deleteList(id, signal) {
    return mutate(listsUrl + '/' + id, 'DELETE', undefined, signal);
}

export function setListItem(id, item, included, signal) {
    const path = `${listsUrl}/${id}/items/${item.mediaType}/${item.tmdbId}`;
    const body = included ? {posterUrl: item.posterUrl} : undefined;
    return mutate(path, included ? 'PUT' : 'DELETE', body, signal);
}

export function getListShare(id, signal) {
    return getJson(`${listsUrl}/${id}/share`, {signal});
}

export async function setListShare(id, enabled, signal) {
    const response = await mutate(`${listsUrl}/${id}/share`, enabled ? 'PUT' : 'DELETE', undefined, signal);
    return response?.shareId ?? null;
}

export function getSharedList(id, signal) {
    return getJson(`/api/shared-lists/${id}`, {signal});
}
