import {useCallback} from 'react';
import MovieHorizontalCard from '@/components/ui/cards/movie-card/horizontal/MovieHorizontalCard';
import SeriesHorizontalCard from '@/components/ui/cards/series-card/horizontal/SeriesHorizontalCard';
import {getCardCredits} from '@/features/catalog/api/contentApi';
import {useVisibleCatalogResource} from '@/features/catalog/hooks/useVisibleCatalogResource';

export default function DiscoverHorizontalCard({content, contentType, href}) {
    const {id, runtime, numberOfSeasons} = content;
    const loadCredits = useCallback(
        (signal) => getCardCredits(contentType, id, signal),
        [contentType, id],
    );
    const {ref, data: credits, failed} = useVisibleCatalogResource(
        `discover-credits:${contentType}:${id}`,
        loadCredits,
    );
    const isSeries = contentType === 'series';
    const Card = isSeries ? SeriesHorizontalCard : MovieHorizontalCard;
    const cardContent = isSeries
        ? {...content, numberOfSeasons: numberOfSeasons > 0 ? numberOfSeasons : credits?.numberOfSeasons}
        : {...content, runtime: runtime > 0 ? runtime : credits?.runtime};

    return (
        <Card
            content={cardContent}
            href={href}
            cardRef={ref}
            credits={credits}
            failed={failed}
        />
    );
}
