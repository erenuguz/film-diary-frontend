import {useCallback} from 'react';
import {getMovieDetails, getSeriesDetails} from '@/features/catalog/api/catalogApi';
import {useCatalogResource} from '@/features/catalog/hooks/useCatalogResource';
import {toMovie} from '@/features/catalog/mappers/movieMapper';
import {toSeries} from '@/features/catalog/mappers/seriesMapper';
import {getMovieMetadata, getSeriesMetadata} from '../data/contentMetadata';

export function useContentDetails(contentType, tmdbId) {
    const load = useCallback(async (signal) => {
        if (contentType === 'movie') {
            const movie = toMovie(await getMovieDetails(tmdbId, {signal}));
            return {...movie, metadata: getMovieMetadata(movie)};
        }

        const series = toSeries(await getSeriesDetails(tmdbId, {signal}));
        return {...series, metadata: getSeriesMetadata(series)};
    }, [contentType, tmdbId]);

    return useCatalogResource(`${contentType}:${tmdbId}`, load);
}
