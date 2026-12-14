import {useCallback} from 'react';
import {getMovieCollection} from '../api/catalogApi';
import {useCatalogResource} from './useCatalogResource';

export function useMovieCollection(collectionId) {
    const load = useCallback((signal) => getMovieCollection(collectionId, {signal}), [collectionId]);
    const {data: collection, error, loading, retry} = useCatalogResource(collectionId, load);

    return {collection, loading, failed: Boolean(error), retry};
}
