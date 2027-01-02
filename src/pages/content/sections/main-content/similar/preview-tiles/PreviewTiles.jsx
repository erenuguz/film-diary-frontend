import {useCallback, useEffect, useRef, useState} from 'react';
import Button from '@/components/ui/button/Button';
import SmallCard from '@/components/ui/cards/small-card/SmallCard';
import './PreviewTiles.css';

function MoviePreviewSlider({tiles}) {
    const viewport = useRef(null);
    const [edges, setEdges] = useState({previous: false, next: false});

    const syncEdges = useCallback(() => {
        const list = viewport.current;
        if (!list) return;

        setEdges({
            previous: list.scrollLeft > 1,
            next: list.scrollLeft + list.clientWidth < list.scrollWidth - 1,
        });
    }, []);

    useEffect(() => {
        const observer = new ResizeObserver(syncEdges);
        observer.observe(viewport.current);
        return () => observer.disconnect();
    }, [syncEdges, tiles.length]);

    function move(direction) {
        const list = viewport.current;
        if (!list) return;

        const gap = Number.parseFloat(getComputedStyle(list).columnGap) || 0;
        list.scrollBy({left: direction * (list.clientWidth + gap)});
    }

    return (
        <div
            className="detail-movie-slider"
            role="region"
            aria-label="Benzer filmler"
        >
            <ul
                ref={viewport}
                className="detail-preview-tiles detail-preview-tiles--scroll"
                tabIndex={edges.previous || edges.next ? 0 : undefined}
                onScroll={syncEdges}
            >
                {tiles}
            </ul>

            {edges.previous && (
                <Button
                    variant="secondary"
                    size="small"
                    className="detail-movie-slider__arrow detail-movie-slider__arrow--previous"
                    aria-label="Önceki filmler"
                    onClick={() => move(-1)}
                >
                    ‹
                </Button>
            )}

            {edges.next && (
                <Button
                    variant="secondary"
                    size="small"
                    className="detail-movie-slider__arrow detail-movie-slider__arrow--next"
                    aria-label="Sonraki filmler"
                    onClick={() => move(1)}
                >
                    ›
                </Button>
            )}
        </div>
    );
}

export default function PreviewTiles({items, contentType}) {
    const route = contentType === 'series' ? 'series' : 'movies';

    const tiles = items.map(
        ({id, title, premiereDate, backdropUrl, posterUrl, rating}) => (
            <li key={id}>
                <SmallCard
                    href={`/${route}/${id}`}
                    title={title}
                    image={backdropUrl || posterUrl}
                    subtitle={premiereDate?.slice(0, 4)}
                    rating={rating}
                />
            </li>
        )
    );

    return contentType === 'movie' ? (
        <MoviePreviewSlider tiles={tiles} />
    ) : (
        <ul className="detail-preview-tiles">{tiles}</ul>
    );
}
