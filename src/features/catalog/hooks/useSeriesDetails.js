import {useCallback} from 'react';
import {getSeriesDetails} from '../api/catalogApi';
import {toSeries} from '../mappers/seriesMapper';
import {useCatalogResource} from './useCatalogResource';

export function useSeriesDetails(tmdbId) {
    const load = useCallback(async (signal) => toSeries(await getSeriesDetails(tmdbId, {signal})), [tmdbId]);
    const {data: series, ...state} = useCatalogResource(tmdbId, load);
    return {series, ...state};
}
