import {useEffect, useState} from 'react';

const MOBILE_LAYOUT = '(max-width: 1024px)';
const SCROLL_DISTANCE = 120;

export default function useMobileHeaderVisibility() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const mobile = window.matchMedia(MOBILE_LAYOUT);
        let previousY = Math.max(0, window.scrollY);
        let hiddenDistance = 0;

        function handleScroll() {
            const currentY = Math.max(0, window.scrollY);
            const delta = currentY - previousY;
            previousY = currentY;

            hiddenDistance = Math.max(0, Math.min(
                SCROLL_DISTANCE, currentY, hiddenDistance + delta,
            ));
            setProgress(hiddenDistance / SCROLL_DISTANCE);
        }

        function updateLayout() {
            previousY = Math.max(0, window.scrollY);
            hiddenDistance = 0;
            setProgress(0);

            window.removeEventListener('scroll', handleScroll);
            if (mobile.matches) {
                window.addEventListener('scroll', handleScroll, {passive: true});
            }
        }

        updateLayout();
        mobile.addEventListener('change', updateLayout);
        return () => {
            mobile.removeEventListener('change', updateLayout);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return progress;
}
