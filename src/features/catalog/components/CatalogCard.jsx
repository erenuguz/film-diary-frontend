import ContentCard from '@/components/ui/content-card/ContentCard';
import {useLocalWatchlist} from '@/features/library/useLocalWatchlist';
import {useCatalogCardData} from '../hooks/useCatalogCardData';
import WatchProviderList from './watch-provider-list/WatchProviderList';

export default function CatalogCard({content, href, contentType, variant, renderMetadata, status}) {
    const watchlist = useLocalWatchlist(contentType, content.id);
    const {ref, metadata, credits, failed} = useCatalogCardData(contentType, content, variant);

    return (
        <ContentCard
            content={content}
            href={href}
            contentType={contentType}
            variant={variant}
            metadata={renderMetadata(metadata)}
            status={status}
            cardRef={ref}
            credits={credits}
            providerList={<WatchProviderList providers={credits?.providers ?? []} heading="Platformlar" />}
            failed={failed}
            {...watchlist}
        />
    );
}
