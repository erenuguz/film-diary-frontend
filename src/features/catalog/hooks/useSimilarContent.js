import {useCallback} from 'react';
import {getSimilarContent} from '../api/catalogApi';
import {useCatalogResource} from './useCatalogResource';

export function useSimilarContent(contentType, id) {
    const load = useCallback(
        (signal) => getSimilarContent(contentType, id, {signal}),
        [contentType, id]
    );

    return useCatalogResource(id > 0 ? `${contentType}:${id}` : null, load);
}
