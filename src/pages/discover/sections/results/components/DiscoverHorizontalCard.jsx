import {useCallback} from 'react';
import HorizontalCard from '@/components/ui/cards/horizontal-card/HorizontalCard';
import {getCardCredits} from '@/features/catalog/api/catalogApi';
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
    const cardContent = contentType === 'series'
        ? {...content, numberOfSeasons: numberOfSeasons > 0 ? numberOfSeasons : credits?.numberOfSeasons}
        : {...content, runtime: runtime > 0 ? runtime : credits?.runtime};

    return (
        <HorizontalCard
            content={cardContent}
            contentType={contentType}
            href={href}
            cardRef={ref}
            credits={credits}
            failed={failed}
        />
    );
}
