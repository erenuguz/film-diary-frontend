import {getCsrfHeaders} from '@/features/auth/api/authApi';

export async function getFavorites({signal} = {}) {
    const response = await fetch('/api/favorites', {signal});

    if (!response.ok) {
        throw new Error('Favoriler yüklenemedi.');
    }

    return response.json();
}

export async function updateFavorite(mediaType, tmdbId, favorite) {
    const response = await fetch(`/api/favorites/${mediaType}/${tmdbId}`, {
        method: favorite ? 'PUT' : 'DELETE',
        headers: await getCsrfHeaders(),
    });

    if (response.status !== 204) {
        throw new Error('Favori güncellenemedi.');
    }
}
