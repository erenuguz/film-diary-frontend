import {getJson} from '@/api/httpClient';
import {getCsrfHeaders} from '@/features/auth/api/authApi';

export function getWatched({signal} = {}) {
    return getJson('/api/watched', {signal});
}

export async function updateWatched(mediaType, tmdbId, watched) {
    const response = await fetch(`/api/watched/${mediaType}/${tmdbId}`, {
        method: watched ? 'PUT' : 'DELETE',
        headers: await getCsrfHeaders(),
    });

    if (response.status !== 204) {
        throw new Error(response.status === 401
            ? 'Devam etmek için tekrar giriş yap.'
            : 'İzleme durumu güncellenemedi. Tekrar dene.');
    }
}
