import {useRef, useState} from 'react';
import Button from '@/components/ui/button/Button';
import DetailSection from '../sections/DetailSection';
import ActorCard from './ActorCard';
import './CastSection.css';

const actorsPerPage = 5;

export default function CastSection({cast, failed}) {
    const viewport = useRef(null);
    const [page, setPage] = useState(0);
    const groups = cast?.length ? [cast.slice(0, actorsPerPage)] : [];

    if (cast?.length > actorsPerPage) {
        groups.push(cast.slice(actorsPerPage, actorsPerPage * 2));
    }

    const canScroll = groups.length > 1;

    function goToPage(index) {
        const element = viewport.current;
        if (!element) return;
        element.focus({preventScroll: true});
        element.scrollTo({left: index * element.clientWidth});
    }

    function updatePage(event) {
        const element = event.currentTarget;
        setPage(Math.round(element.scrollLeft / element.clientWidth));
    }

    return (
        <DetailSection id="detail-cast" title="Oyuncular">
            {groups.length > 0 ? (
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
                            onClick={() => goToPage(0)}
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
                            {page === groups.length - 1 && (
                                <Button size="small" variant="ghost" className="detail-cast__all" disabled>
                                    Tümünü gör
                                </Button>
                            )}
                        </div>
                    )}
                </div>
            ) : (
                <p className="detail-cast__message" role="status">
                    {failed ? 'Oyuncu bilgileri alınamadı.' : cast ? 'Oyuncu bilgisi bulunamadı.' : 'Oyuncular yükleniyor…'}
                </p>
            )}
        </DetailSection>
    );
}
