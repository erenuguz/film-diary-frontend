import {getJson} from '@/api/httpClient';
import {getCsrfHeaders} from '@/features/auth/api/authApi';

const root = '/api/episode-progress';

export function getContinueWatching(signal) {
    return getJson(`${root}/continue`, {signal});
}

export function getEpisodeProgress(seriesId, signal) {
    return getJson(`${root}/${seriesId}`, {signal});
}

export async function updateEpisodeProgress(seriesId, season, episode, watched, signal) {
    const response = await fetch(`${root}/${seriesId}/${season}/${episode}`, {
        method: watched ? 'PUT' : 'DELETE',
        headers: await getCsrfHeaders({signal}),
        signal,
    });

    if (response.status === 401) throw new Error('Devam etmek için tekrar giriş yap.');
    if (response.status === 400) throw new Error('Bu bölüm henüz yayınlanmamış olabilir.');
    if (response.status === 404) throw new Error('Bu bölüm artık bulunamıyor.');
    if (response.status !== 204) throw new Error('Bölüm kaydedilemedi. Tekrar dene.');
}
