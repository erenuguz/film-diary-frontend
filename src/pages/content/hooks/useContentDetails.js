import {useEffect, useState} from 'react';
import {getMovieDetails} from '@/features/catalog/api/movieApi';
import {getSeriesDetails} from '@/features/catalog/api/seriesApi';
import {getMovieMetadata, getSeriesMetadata} from '../data/contentMetadata';

export function useContentDetails(contentType, id) {
    const [result, setResult] = useState(null);

    useEffect(() => {
        if (!id) return;

        const controller = new AbortController();
        const isMovie = contentType === 'movie';
        const getDetails = isMovie ? getMovieDetails : getSeriesDetails;
        const getMetadata = isMovie ? getMovieMetadata : getSeriesMetadata;

        async function loadDetails() {
            try {
                const details = await getDetails(id, controller.signal);

                if (!controller.signal.aborted) {
                    const content = {...details, metadata: getMetadata(details)};
                    setResult({contentType, id, content, error: null});
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setResult({contentType, id, content: null, error});
                }
            }
        }

        loadDetails();
        return () => controller.abort();
    }, [contentType, id]);

    const current = result?.contentType === contentType && result.id === id ? result : null;

    return {content: current?.content, error: current?.error};
}
