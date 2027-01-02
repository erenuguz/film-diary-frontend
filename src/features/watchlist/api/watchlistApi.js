import {getCsrfHeaders} from '@/features/auth/api/authApi';
import {getJson} from '@/api/httpClient';

export function getWatchlist({signal} = {}) {
    return getJson('/api/watchlist', {signal});
}

export async function updateWatchlist(mediaType, tmdbId, saved) {
    const response = await fetch('/api/watchlist/' + mediaType + '/' + tmdbId, {
        method: saved ? 'PUT' : 'DELETE',
        headers: await getCsrfHeaders(),
    });

    if (response.status !== 204) {
        throw new Error('İzleme listesi güncellenemedi.');
    }
}
