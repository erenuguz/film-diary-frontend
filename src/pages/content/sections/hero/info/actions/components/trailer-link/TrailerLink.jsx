import {useCallback} from 'react';
import {getContentTrailer} from '@/features/catalog/api/contentApi';
import {useVisibleCatalogResource} from '@/features/catalog/hooks/useVisibleCatalogResource';

export default function TrailerLink({mediaType, tmdbId}) {
    const load = useCallback((signal) => getContentTrailer(mediaType, tmdbId, signal), [mediaType, tmdbId]);
    const {ref, data} = useVisibleCatalogResource(`trailer:${mediaType}:${tmdbId}`, load);

    return (
        <span ref={ref} className="content-actions__trailer">
            {data?.url && (
                <a className="button button--secondary button--small"
                    href={data.url} target="_blank" rel="noopener noreferrer"
                    aria-label="Fragmanı YouTube’da aç (yeni sekme)">
                    <span aria-hidden="true">▶</span> Fragmanı izle
                </a>
            )}
        </span>
    );
}
