import {useCallback} from 'react';
import {getSeriesSeason} from '../api/catalogApi';
import {useCatalogResource} from './useCatalogResource';

export function useSeriesSeason(seriesId, seasonNumber) {
    const load = useCallback((signal) => getSeriesSeason(seriesId, seasonNumber, {signal}), [seriesId, seasonNumber]);
    const {data, error, loading, retry} = useCatalogResource(`${seriesId}:${seasonNumber}`, load);

    return {episodes: data?.episodes ?? [], loading, failed: Boolean(error), retry};
}
