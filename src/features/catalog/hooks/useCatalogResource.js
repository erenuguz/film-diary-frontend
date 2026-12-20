import {useEffect, useState} from 'react';

export function useCatalogResource(key, load) {
    const [attempt, setAttempt] = useState(0);
    const [result, setResult] = useState(null);

    useEffect(() => {
        if (key == null) return;

        const controller = new AbortController();

        async function fetchResource() {
            try {
                const data = await load(controller.signal);
                if (!controller.signal.aborted) setResult({key, attempt, data, error: null});
            } catch (error) {
                if (!controller.signal.aborted) setResult({key, attempt, data: null, error: error.message});
            }
        }

        fetchResource();
        return () => controller.abort();
    }, [key, load, attempt]);

    const current = result?.key === key && result.attempt === attempt ? result : null;
    return {
        data: current?.data ?? null,
        error: current?.error ?? null,
        loading: key != null && !current,
        retry: () => setAttempt((previous) => previous + 1),
    };
}
