import {useEffect, useState} from 'react';

const SCROLL_DISTANCE = 120;

export default function useHeaderVisibility() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let previousY = Math.max(0, window.scrollY);
        let hiddenDistance = 0;

        function handleScroll() {
            const currentY = Math.max(0, window.scrollY);
            const delta = currentY - previousY;
            previousY = currentY;

            hiddenDistance = Math.max(
                0,
                Math.min(SCROLL_DISTANCE, currentY, hiddenDistance + delta)
            );

            setProgress(hiddenDistance / SCROLL_DISTANCE);
        }

        window.addEventListener('scroll', handleScroll, {passive: true});
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return progress;
}
