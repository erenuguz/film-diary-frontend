import '@/components/ui/cards/ContentCard.css';
import HorizontalCard from '@/components/ui/cards/horizontal-card/HorizontalCard';
import VerticalCard from '@/components/ui/cards/vertical-card/VerticalCard';
import {useLocalWatchlist} from '@/features/library/useLocalWatchlist';
import {useCatalogCardData} from './hooks/useCatalogCardData';

export default function CatalogCard({content, contentType, variant = 'vertical'}) {
    const watchlist = useLocalWatchlist(contentType, content.id);
    const {ref, metadata, credits, failed} = useCatalogCardData(contentType, content, variant);
    const isSeries = contentType === 'series';
    const cardContent = isSeries
        ? {...content, numberOfSeasons: content.numberOfSeasons > 0 ? content.numberOfSeasons : metadata?.numberOfSeasons}
        : {...content, runtime: content.runtime > 0 ? content.runtime : metadata?.runtime};

    const Card = variant === 'horizontal' ? HorizontalCard : VerticalCard;

    return (
        <Card
            content={cardContent}
            href={`/${isSeries ? 'series' : 'movies'}/${content.id}`}
            contentType={contentType}
            cardRef={ref}
            credits={credits}
            failed={failed}
            {...watchlist}
        />
    );
}
