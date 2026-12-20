import {useCallback} from 'react';
import {getCardCredits} from '../api/catalogApi';
import {useVisibleCatalogResource} from './useVisibleCatalogResource';

export function useCardCredits(contentType, id, enabled) {
    const load = useCallback((signal) => getCardCredits(contentType, id, {signal}), [contentType, id]);
    const {data: credits, ...state} = useVisibleCatalogResource(enabled ? `${contentType}:${id}` : null, load);
    return {credits, ...state};
}
