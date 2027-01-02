import {useCallback} from 'react';
import Button from '@/components/ui/button/Button';
import MovieHorizontalCard from '@/components/ui/cards/movie-card/horizontal/MovieHorizontalCard';
import MovieVerticalCard from '@/components/ui/cards/movie-card/vertical/MovieVerticalCard';
import SeriesHorizontalCard from '@/components/ui/cards/series-card/horizontal/SeriesHorizontalCard';
import SeriesVerticalCard from '@/components/ui/cards/series-card/vertical/SeriesVerticalCard';
import {getCardCredits} from '@/features/catalog/api/contentApi';
import {useVisibleCatalogResource} from '@/features/catalog/hooks/useVisibleCatalogResource';
import './CollectionMediaCard.css';

const cards = {
    movie: {grid: MovieVerticalCard, list: MovieHorizontalCard, route: '/movies/'},
    series: {grid: SeriesVerticalCard, list: SeriesHorizontalCard, route: '/series/'},
};

export default function CollectionMediaCard({item, view, onRetry, renderUnavailableAction, renderItemDetails}) {
    const {mediaType, tmdbId, content, failed} = item;
    const hasCredits = view === 'list' && Boolean(content);
    const loadCredits = useCallback(
        (signal) => getCardCredits(mediaType, tmdbId, signal),
        [mediaType, tmdbId],
    );
    const {ref, data: credits, failed: creditsFailed} = useVisibleCatalogResource(
        hasCredits ? mediaType + ':' + tmdbId : null,
        loadCredits,
    );
    const card = cards[mediaType];
    const Card = card[view];

    return (
        <li ref={ref} className="collection-media-card">
            {content ? (
                <Card content={content} href={card.route + tmdbId} credits={credits} failed={creditsFailed} />
            ) : (
                <div className="collection-media-card__status">
                    <p>{failed ? 'İçerik bilgileri alınamadı.' : 'İçerik yükleniyor…'}</p>
                    {failed && (
                        <Button onClick={() => onRetry(item)} variant="secondary" size="small">
                            Tekrar Dene
                        </Button>
                    )}
                    {failed && renderUnavailableAction?.(item)}
                </div>
            )}
            {renderItemDetails?.(item)}
        </li>
    );
}
