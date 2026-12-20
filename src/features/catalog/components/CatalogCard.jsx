import ContentCard from '@/components/ui/cards/ContentCard';
import {useLocalWatchlist} from '@/features/library/useLocalWatchlist';
import {useCatalogCardData} from '../hooks/useCatalogCardData';
import WatchProviderList from './watch-provider-list/WatchProviderList';

export default function CatalogCard({content, href, contentType, variant, renderMetadata, status}) {
    const watchlist = useLocalWatchlist(contentType, content.id);
    const {ref, metadata, credits, failed} = useCatalogCardData(contentType, content, variant);
    const providers = credits?.providers ?? [];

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
            providerList={providers.length > 0 ? <WatchProviderList providers={providers} /> : null}
            failed={failed}
            {...watchlist}
        />
    );
}
