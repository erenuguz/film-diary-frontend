import {useEffect, useRef, useState} from 'react';
import {getCardCredits} from '../api/catalogApi';

export function useCardCredits(contentType, id, enabled) {
    const ref = useRef(null);
    const [credits, setCredits] = useState(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const element = ref.current;
        const controller = new AbortController();

        if (!enabled || !ref.current) return;

        function load() {
            getCardCredits(contentType, id, {signal: controller.signal})
                .then((data) => {
                    if (!controller.signal.aborted) setCredits(data);
                })
                .catch(() => {
                    if (!controller.signal.aborted) setFailed(true);
                });
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting || controller.signal.aborted) return;
            observer.disconnect();
            load();
        });

        observer.observe(element);

        return () => {
            observer.disconnect();
            controller.abort();
        };
    }, [contentType, id, enabled]);

    return {ref, credits, failed};
}
