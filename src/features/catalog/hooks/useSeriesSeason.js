import {useCallback} from 'react';
import {getSeriesSeason} from '../api/catalogApi';
import {useCatalogResource} from './useCatalogResource';

export function useSeriesSeason(seriesId, seasonNumber) {
    const load = useCallback((signal) => getSeriesSeason(seriesId, seasonNumber, {signal}), [seriesId, seasonNumber]);
    const key = seriesId > 0 && Number.isInteger(seasonNumber) ? `${seriesId}:${seasonNumber}` : null;
    const {data, error, loading, retry} = useCatalogResource(key, load);

    return {episodes: data?.episodes ?? [], loading, failed: Boolean(error), retry};
}
