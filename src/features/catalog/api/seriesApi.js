import {getJson} from '../../../api/httpClient.js';
import {toSeries} from '../mappers/seriesMapper.js';

export async function getPopularSeries(signal) {
    const data = await getJson('/api/catalog/tmdb/series/popular?page=1', {signal});

    if (!Array.isArray(data?.items)) {
        throw new Error('Dizi listesi okunamadı.');
    }

    return data.items
        .filter((series) => Number.isInteger(series?.tmdbId) && series.tmdbId > 0)
        .map(toSeries);
}

export async function getSeriesDetails(id, signal) {
    const series = await getJson(`/api/catalog/tmdb/series/${id}`, {signal});

    if (series?.tmdbId !== id || typeof series.title !== 'string') {
        throw new Error('Dizi detayı okunamadı.');
    }

    return toSeries(series);
}

export async function getSeriesSeason(seriesId, seasonNumber, signal) {
    const data = await getJson(`/api/catalog/tmdb/series/${seriesId}/seasons/${seasonNumber}`, {signal});

    if (data?.seasonNumber !== seasonNumber || !Array.isArray(data.episodes)) {
        throw new Error('Sezon bilgisi okunamadı.');
    }

    return data.episodes.filter((episode) =>
        Number.isInteger(episode?.id) && episode.id > 0 && Number.isInteger(episode.number),
    );
}
