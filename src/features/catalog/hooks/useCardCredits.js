import {useEffect, useRef, useState} from 'react';
import {getCardCredits} from '../api/catalogApi';

export function useCardCredits(contentType, id, enabled) {
    const ref = useRef(null);
    const [result, setResult] = useState(null);
    const key = enabled ? `${contentType}:${id}` : null;

    useEffect(() => {
        const element = ref.current;
        if (!key || !element) return;

        const controller = new AbortController();

        async function load() {
            try {
                const credits = await getCardCredits(contentType, id, {signal: controller.signal});
                if (!controller.signal.aborted) setResult({key, credits, failed: false});
            } catch {
                if (!controller.signal.aborted) setResult({key, credits: null, failed: true});
            }
        }

        let observer;
        if (typeof IntersectionObserver === 'function') {
            observer = new IntersectionObserver(([entry]) => {
                if (!entry?.isIntersecting || controller.signal.aborted) return;
                observer.disconnect();
                load();
            });
            observer.observe(element);
        } else {
            load();
        }

        return () => {
            observer?.disconnect();
            controller.abort();
        };
    }, [contentType, id, key]);

    const current = result?.key === key ? result : null;
    return {
        ref,
        credits: current?.credits ?? null,
        failed: current?.failed ?? false,
        loading: Boolean(key && !current),
    };
}
