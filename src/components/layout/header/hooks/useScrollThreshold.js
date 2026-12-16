import {useCallback, useState, useSyncExternalStore} from 'react';

function subscribe(onChange) {
    window.addEventListener('scroll', onChange, {passive: true});
    return () => window.removeEventListener('scroll', onChange);
}

function getServerSnapshot() {
    return false;
}

export function useScrollThreshold(variableName) {
    const [threshold] = useState(() => {
        if (typeof window === 'undefined') return 0;
        const value = getComputedStyle(document.documentElement)
            .getPropertyValue(variableName);
        return Number.parseFloat(value) || 0;
    });
    const getSnapshot = useCallback(() => window.scrollY > threshold, [threshold]);

    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
