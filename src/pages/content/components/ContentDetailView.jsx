import {useCardCredits} from '@/features/catalog/hooks/useCardCredits';
import {detailPreviewData} from '../data/detailPreviewData';
import ContentHero from '../sections/hero/ContentHero';
import ContentMain from '../sections/main-content/ContentMain';
import ContentSidebar from '../sections/sidebar/ContentSidebar';
import './ContentDetailView.css';

export default function ContentDetailView({content, contentType}) {
    const {ref, credits, failed, loading} = useCardCredits(contentType, content.id, true);
    const preview = detailPreviewData[contentType];

    return (
        <>
            <ContentHero
                content={content}
                contentType={contentType}
                summaryRef={ref}
                leadNames={credits?.leadNames}
            />
            <div className="content-details">
                <ContentMain
                    content={content}
                    contentType={contentType}
                    cast={credits?.cast}
                    castFailed={failed}
                    similarItems={preview.similar}
                />
                <ContentSidebar
                    diary={preview.diary}
                    rating={content.rating}
                    voteCount={content.voteCount}
                    providers={credits?.providers ?? []}
                    providersFailed={failed}
                    providersLoading={loading}
                />
            </div>
        </>
    );
}
