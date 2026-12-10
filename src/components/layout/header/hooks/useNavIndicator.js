import {useLayoutEffect} from 'react';
import {useLocation} from 'react-router';

export function useNavIndicator(listRef, indicatorRef) {
    const {pathname} = useLocation();

    useLayoutEffect(() => {
        const list = listRef.current;
        const indicator = indicatorRef.current;
        if (!list || !indicator) return;
        let active = true;
        let frame;

        function update() {
            const link = list.querySelector('[aria-current="page"]');
            if (!link || !list.getClientRects().length) {
                indicator.dataset.visible = 'false';
                return;
            }
            const bounds = link.getBoundingClientRect();
            const parent = list.getBoundingClientRect();
            const height = indicator.getBoundingClientRect().height;
            indicator.style.width = `${bounds.width}px`;
            indicator.style.transform = `translate(${bounds.left - parent.left}px, ${bounds.bottom - parent.top - height}px)`;
            indicator.dataset.visible = 'true';
            if (!indicator.dataset.ready) {
                frame = requestAnimationFrame(() => {
                    indicator.dataset.ready = 'true';
                });
            }
        }

        update();
        const observer = new ResizeObserver(update);
        observer.observe(list);
        list.querySelectorAll('a').forEach((link) => observer.observe(link));
        document.fonts.ready.then(() => {
            if (active) update();
        });

        return () => {
            active = false;
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [pathname, listRef, indicatorRef]);
}
