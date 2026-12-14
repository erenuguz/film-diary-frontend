import {useCardCredits} from '@/features/catalog/hooks/useCardCredits';
import ContentSummary from './content-summary/ContentSummary';
import ContentDetails from './content-details/ContentDetails';

export default function ContentDetailView({content, contentType}) {
    const {ref, credits, failed} = useCardCredits(contentType, content.id, true);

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
            />
        </>
    );
}
