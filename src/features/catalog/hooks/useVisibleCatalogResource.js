import {useEffect, useRef, useState} from 'react';

export function useVisibleCatalogResource(key, load) {
    const ref = useRef(null);
    const [result, setResult] = useState(null);

    useEffect(() => {
        const element = ref.current;
        if (!key || !element) return;

        const controller = new AbortController();

        async function fetchResource() {
            try {
                const data = await load(controller.signal);
                if (!controller.signal.aborted) setResult({key, data, failed: false});
            } catch {
                if (!controller.signal.aborted) setResult({key, data: null, failed: true});
            }
        }

        let observer;
        if (typeof IntersectionObserver === 'function') {
            observer = new IntersectionObserver(([entry]) => {
                if (!entry?.isIntersecting || controller.signal.aborted) return;
                observer.disconnect();
                fetchResource();
            });
            observer.observe(element);
        } else {
            fetchResource();
        }

        return () => {
            observer?.disconnect();
            controller.abort();
        };
    }, [key, load]);

    const current = result?.key === key ? result : null;
    return {
        ref,
        data: current?.data ?? null,
        failed: current?.failed ?? false,
        loading: Boolean(key && !current),
    };
}
