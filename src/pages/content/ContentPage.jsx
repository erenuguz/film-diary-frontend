import {useParams} from 'react-router';
import {useCardCredits} from '@/features/catalog/hooks/useCardCredits';
import {detailPreviewData} from './data/detailPreviewData';
import {useContentDetails} from './hooks/useContentDetails';
import ContentHero from './sections/hero/ContentHero';
import ContentMain from './sections/main-content/ContentMain';
import ContentSidebar from './sections/sidebar/ContentSidebar';
import './ContentPage.css';

export default function ContentPage({contentType}) {
    const {movieId, seriesId} = useParams();
    const isMovie = contentType === 'movie';
    const tmdbId = isMovie ? movieId : seriesId;
    const {data: content, error} = useContentDetails(contentType, tmdbId);
    const {
        ref: summaryRef,
        credits,
        failed: creditsFailed,
        loading: creditsLoading,
    } = useCardCredits(contentType, content?.id, Boolean(content));
    const preview = detailPreviewData[contentType];

    if (!content) {
        const contentLabel = isMovie ? 'Film' : 'Dizi';
        const message = error
            ? `${contentLabel} bilgileri getirilemedi. ${error}`
            : `${contentLabel} yükleniyor...`;

        return (
            <div className="content-page">
                <ContentHero message={message} failed={Boolean(error)} />
            </div>
        );
    }

    return (
        <div className="content-page">
            <ContentHero
                content={content}
                contentType={contentType}
                summaryRef={summaryRef}
                leadNames={credits?.leadNames}
            />
            <div className="content-details">
                <ContentMain
                    content={content}
                    contentType={contentType}
                    cast={credits?.cast}
                    castFailed={creditsFailed}
                    similarItems={preview.similar}
                />
                <ContentSidebar
                    diary={preview.diary}
                    rating={content.rating}
                    voteCount={content.voteCount}
                    providers={credits?.providers ?? []}
                    providersFailed={creditsFailed}
                    providersLoading={creditsLoading}
                />
            </div>
        </div>
    );
}
