import {getJson} from '@/api/httpClient';
import {getCsrfHeaders} from '@/features/auth/api/authApi';

const root = '/api/comments';

function getPage(path, {before, focus, signal}) {
    const query = new URLSearchParams();
    if (before) query.set('before', before);
    if (focus) query.set('focus', focus);
    return getJson(query.size ? `${path}?${query}` : path, {signal});
}

export function getContentComments(mediaType, tmdbId, page) {
    return getPage(`${root}/${mediaType}/${tmdbId}`, page);
}

export function getMyComments(page) {
    return getPage(root + '/mine', page);
}

export async function postComment(mediaType, tmdbId, body, signal) {
    const requestSignal = AbortSignal.any([signal, AbortSignal.timeout(25_000)]);
    const response = await fetch(`${root}/${mediaType}/${tmdbId}`, {
        method: 'POST',
        signal: requestSignal,
        headers: {
            'Content-Type': 'application/json',
            ...(await getCsrfHeaders({signal: requestSignal})),
        },
        body: JSON.stringify({body}),
    });

    if (!response.ok) {
        throw new Error(response.status === 401
            ? 'Yorum göndermek için tekrar giriş yap.'
            : 'Yorum gönderilemedi. Tekrar dene.');
    }

    return response.json();
}
