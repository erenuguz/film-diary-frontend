import {useCardCredits} from '@/features/catalog/hooks/useCardCredits';
import ContentSummary from '../sections/summary/ContentSummary';
import ContentDetails from './details-layout/ContentDetails';

export default function ContentDetailView({content, contentType}) {
    const {ref, credits, failed, loading} = useCardCredits(contentType, content.id, true);

    return (
        <>
            <ContentSummary
                content={content}
                contentType={contentType}
                summaryRef={ref}
                leadNames={credits?.leadNames}
            />
            <ContentDetails
                contentType={contentType}
                rating={content.rating}
                voteCount={content.voteCount}
                cast={credits?.cast}
                castFailed={failed}
                providers={credits?.providers ?? []}
                providersFailed={failed}
                providersLoading={loading}
                seriesId={contentType === 'series' ? content.id : null}
                seasons={content.seasons}
                movieId={contentType === 'movie' ? content.id : null}
                collectionId={content.collectionId}
            />
        </>
    );
}
