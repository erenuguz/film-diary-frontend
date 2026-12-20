import {useCallback} from 'react';
import {getCardCredits, getMovieDetails, getSeriesDetails} from '../api/catalogApi';
import {useVisibleCatalogResource} from './useVisibleCatalogResource';

export function useCatalogCardData(contentType, content, variant) {
    const {id, runtime, numberOfSeasons} = content;
    const horizontal = variant === 'horizontal';
    const isMovie = contentType === 'movie';
    const missingMetadata = isMovie ? !(runtime > 0) : !(numberOfSeasons > 0);
    const load = useCallback((signal) => {
        if (horizontal) return getCardCredits(contentType, id, {signal});
        const getDetails = isMovie ? getMovieDetails : getSeriesDetails;
        return getDetails(id, {signal});
    }, [contentType, horizontal, id, isMovie]);

    const key = horizontal || missingMetadata ? `${variant}:${contentType}:${id}` : null;
    const {ref, data, failed} = useVisibleCatalogResource(key, load);
    return {ref, metadata: data, credits: horizontal ? data : null, failed: horizontal && failed};
}
