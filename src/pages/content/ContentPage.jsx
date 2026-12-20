import {useParams} from 'react-router';
import {detailPreviewData} from './data/detailPreviewData';
import {useContentPageData} from './hooks/useContentPageData';
import ContentHero from './sections/hero/ContentHero';
import ContentMain from './sections/main-content/ContentMain';
import ContentSidebar from './sections/sidebar/ContentSidebar';
import './ContentPage.css';

export default function ContentPage({contentType}) {
    const {movieId, seriesId} = useParams();
    const isMovie = contentType === 'movie';
    const tmdbId = isMovie ? movieId : seriesId;
    const {
        content, error, summaryRef, leadNames, cast, providers,
        creditsFailed, creditsLoading, similar, collection, season,
    } = useContentPageData(contentType, tmdbId);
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
                leadNames={leadNames}
            />
            <div className="content-details">
                <ContentMain
                    content={content}
                    contentType={contentType}
                    cast={cast}
                    castFailed={creditsFailed}
                    similar={similar}
                    collection={collection}
                    season={season}
                />
                <ContentSidebar
                    diary={preview.diary}
                    rating={content.rating}
                    voteCount={content.voteCount}
                    providers={providers}
                    providersFailed={creditsFailed}
                    providersLoading={creditsLoading}
                />
            </div>
        </div>
    );
}
