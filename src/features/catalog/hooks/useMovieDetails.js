import {useCallback} from 'react';
import {getMovieDetails} from '../api/catalogApi';
import {toMovie} from '../mappers/movieMapper';
import {useCatalogResource} from './useCatalogResource';

export function useMovieDetails(tmdbId) {
    const load = useCallback(async (signal) => toMovie(await getMovieDetails(tmdbId, {signal})), [tmdbId]);
    const {data: movie, ...state} = useCatalogResource(tmdbId, load);
    return {movie, ...state};
}
