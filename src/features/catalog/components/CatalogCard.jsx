import ContentCard from '@/components/ui/content-card/ContentCard';
import {useLocalWatchlist} from '@/features/library/useLocalWatchlist';
import {useCardCredits} from '../hooks/useCardCredits';
import WatchProviderList from './watch-provider-list/WatchProviderList';

export default function CatalogCard({content, href, contentType, variant, renderMetadata, status}) {
    const watchlist = useLocalWatchlist(contentType, content.id);
    const {ref, credits, failed} = useCardCredits(contentType, content.id, variant === 'horizontal');

    return (
        <ContentCard
            content={content}
            href={href}
            contentType={contentType}
            variant={variant}
            metadata={renderMetadata(credits)}
            status={status}
            creditsRef={ref}
            credits={credits}
            providerList={<WatchProviderList providers={credits?.providers ?? []} heading="Platformlar" />}
            failed={failed}
            {...watchlist}
        />
    );
}
