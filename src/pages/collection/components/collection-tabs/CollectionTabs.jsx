import {useLayoutEffect, useRef} from 'react';
import {NavLink, useLocation} from 'react-router';
import collectionTabs from '@/features/collection/data/collectionTabs';
import './CollectionTabs.css';

export default function CollectionTabs() {
    const nav = useRef(null);
    const {pathname} = useLocation();

    useLayoutEffect(() => {
        const container = nav.current;
        const active = container?.querySelector('[aria-current="page"]');
        if (!active) return;

        function keepActiveVisible() {
            const viewport = container.getBoundingClientRect();
            const bounds = active.getBoundingClientRect();
            if (bounds.left < viewport.left) container.scrollLeft += bounds.left - viewport.left;
            if (bounds.right > viewport.right) container.scrollLeft += bounds.right - viewport.right;
        }

        keepActiveVisible();
        const observer = new ResizeObserver(keepActiveVisible);
        observer.observe(container);
        return () => observer.disconnect();
    }, [pathname]);

    return (
        <nav ref={nav} className="collection-tabs" aria-label="Koleksiyonum">
            <ul className="collection-tabs__list">
                {collectionTabs.map(({id, label, href}) => (
                    <li key={id}>
                        <NavLink className="collection-tabs__link" to={href} end={id !== 'lists'}>
                            {label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
