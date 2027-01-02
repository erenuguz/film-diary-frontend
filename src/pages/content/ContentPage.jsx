import {useDocumentTitle} from '@/hooks/useDocumentTitle';
import {useCallback} from 'react';
import {useParams} from 'react-router';
import {getCardCredits} from '@/features/catalog/api/contentApi';
import {useVisibleCatalogResource} from '@/features/catalog/hooks/useVisibleCatalogResource';
import {useContentDetails} from './hooks/useContentDetails';
import ContentHero from './sections/hero/ContentHero';
import ContentMain from './sections/main-content/ContentMain';
import ContentSidebar from './sections/sidebar/ContentSidebar';
import './ContentPage.css';

function parseContentId(value) {
    if (!/^\d+$/.test(value ?? '')) return null;
    const id = Number(value);
    return id > 0 && id <= 2_147_483_647 ? id : null;
}

export default function ContentPage({contentType}) {
    const {movieId, seriesId} = useParams();
    const isMovie = contentType === 'movie';
    const id = parseContentId(isMovie ? movieId : seriesId);
    const contentLabel = isMovie ? 'Film' : 'Dizi';
    const {content, error, retry} = useContentDetails(contentType, id);

    const loadCredits = useCallback(
        (signal) => getCardCredits(contentType, id, signal),
        [contentType, id],
    );
    const {ref, data: credits, loading: creditsLoading, failed: creditsFailed} = useVisibleCatalogResource(
        content ? `${contentType}:${id}` : null,
        loadCredits,
    );

    const notFound = !id || error?.status === 404;
    useDocumentTitle(content?.title);

    const failureMessage = notFound
        ? `${contentLabel} bulunamadı.`
        : error
          ? `${contentLabel} bilgileri getirilemedi.`
          : null;

    return (
        <div className="content-page">
            <ContentHero
                content={content}
                contentType={contentType}
                summaryRef={ref}
                leadNames={credits?.leadNames}
                message={failureMessage ?? `${contentLabel} yükleniyor...`}
                failed={Boolean(failureMessage)}
                retry={error && !notFound ? retry : undefined}
                notFound={notFound}
            />
            {content && (
                <div className="content-details">
                    <ContentMain
                        collectionId={isMovie ? content.collectionId : null}
                        contentType={contentType}
                        contentId={content.id}
                        seasons={content.seasons}
                        cast={credits?.cast}
                        castLoading={creditsLoading}
                        castFailed={creditsFailed}
                    />
                    <ContentSidebar mediaType={contentType} tmdbId={content.id}
                        rating={content.rating} voteCount={content.voteCount} credits={credits} creditsFailed={creditsFailed} />
                </div>
            )}
        </div>
    );
}
