import {useEffect, useState} from 'react';
import {getMovieCollection} from '../api/catalogApi';

export function useMovieCollection(collectionId) {
    const [attempt, setAttempt] = useState(0);
    const [result, setResult] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        getMovieCollection(collectionId, {signal: controller.signal})
            .then((data) => {
                if (!controller.signal.aborted) {
                    setResult({collectionId, attempt, data, failed: false});
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setResult({collectionId, attempt, data: null, failed: true});
                }
            });

        return () => controller.abort();
    }, [collectionId, attempt]);

    const current = result?.collectionId === collectionId && result.attempt === attempt ? result : null;

    return {
        collection: current?.data,
        loading: !current,
        failed: current?.failed ?? false,
        retry: () => setAttempt((previous) => previous + 1),
    };
}
