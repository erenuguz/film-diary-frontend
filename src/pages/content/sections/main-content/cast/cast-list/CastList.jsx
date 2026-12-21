import {useRef, useState} from 'react';
import Button from '@/components/ui/button/Button';
import ActorCard from '@/components/ui/cards/actor-card/ActorCard';

const actorsPerPage = 5;

export default function CastList({cast}) {
    const viewport = useRef(null);
    const [page, setPage] = useState(0);
    const groups = Array.from({length: Math.ceil(cast.length / actorsPerPage)}, (_, index) => {
        const start = index * actorsPerPage;
        return cast.slice(start, start + actorsPerPage);
    });

    const canScroll = groups.length > 1;

    function goToPage(index) {
        const element = viewport.current;
        if (!element) return;
        element.focus({preventScroll: true});
        element.scrollTo({left: index * element.clientWidth});
    }

    function updatePage(event) {
        const element = event.currentTarget;
        if (element.clientWidth === 0) return;
        const nextPage = Math.round(element.scrollLeft / element.clientWidth);
        setPage(Math.max(0, Math.min(groups.length - 1, nextPage)));
    }

    return (
        <div className="detail-cast__slider" data-paged={canScroll}>
            <div
                ref={viewport}
                className="detail-cast__viewport"
                aria-label="Oyuncu kartları"
                role="region"
                tabIndex={canScroll ? 0 : undefined}
                onScroll={canScroll ? updatePage : undefined}
            >
                {groups.map((actors, index) => (
                    <ul className="detail-cast__page" key={index} aria-label={`Oyuncular ${index + 1}. grup`}>
                        {actors.map((actor, slot) => (
                            <li key={`${actor.id}-${slot}`}><ActorCard actor={actor} /></li>
                        ))}
                    </ul>
                ))}
            </div>

            {page > 0 && (
                <Button
                    size="small"
                    variant="secondary"
                    className="detail-cast__arrow detail-cast__previous"
                    aria-label="Önceki oyuncular"
                    onClick={() => goToPage(page - 1)}
                >
                    ‹
                </Button>
            )}

            {canScroll && (
                <div className="detail-cast__rail">
                    <Button
                        size="small"
                        variant="secondary"
                        className="detail-cast__arrow"
                        aria-label="Sonraki oyuncular"
                        disabled={page === groups.length - 1}
                        onClick={() => goToPage(page + 1)}
                    >
                        ›
                    </Button>
                </div>
            )}
        </div>
    );
}
