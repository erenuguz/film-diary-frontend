import {useLayoutEffect, useRef} from 'react';

export default function useHeroViewportHeight() {
    const heroRef = useRef(null);

    useLayoutEffect(() => {
        const hero = heroRef.current;
        const viewport = document.documentElement;
        let previousWidth;

        function updateHeight() {
            const width = viewport.clientWidth;
            if (width === previousWidth) return;

            previousWidth = width;
            hero.style.setProperty('--hero-viewport-height', `${window.innerHeight}px`);
        }

        updateHeight();
        window.addEventListener('resize', updateHeight);

        return () => window.removeEventListener('resize', updateHeight);
    }, []);

    return heroRef;
}
