import {getJson} from '@/api/httpClient';
import {getCsrfHeaders} from '@/features/auth/api/authApi';

export function getRatings({signal}) {
    return getJson('/api/ratings', {signal});
}

export async function updateRating(mediaType, tmdbId, score) {
    const removing = score === null;
    const response = await fetch(`/api/ratings/${mediaType}/${tmdbId}`, {
        method: removing ? 'DELETE' : 'PUT',
        headers: {
            ...(await getCsrfHeaders()),
            ...(!removing && {'Content-Type': 'application/json'}),
        },
        body: removing ? undefined : JSON.stringify({score}),
    });

    if (response.status !== 204) {
        throw new Error(response.status === 401
            ? 'Devam etmek için tekrar giriş yap.'
            : 'Puan güncellenemedi. Tekrar dene.');
    }
}
