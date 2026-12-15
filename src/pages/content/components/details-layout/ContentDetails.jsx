import {detailPreviewData} from '../../data/detailPreviewData';
import CastSection from '../../sections/cast/CastSection';
import SeasonsSection from '../../sections/seasons/SeasonsSection';
import MovieCollectionSection from '../../sections/collection/MovieCollectionSection';
import CommentsPreview from '../../sections/comments/CommentsPreview';
import SimilarContentPreview from '../../sections/similar/SimilarContentPreview';
import ContentSidebar from '../../sections/sidebar/ContentSidebar';
import './ContentDetails.css';

export default function ContentDetails({
    contentType,
    rating,
    voteCount,
    cast,
    castFailed,
    providers,
    providersFailed,
    providersLoading,
    seriesId,
    seasons,
    movieId,
    collectionId,
}) {
    const preview = detailPreviewData[contentType];

    return (
        <div className="content-details">
            <div className="content-details__sections">
                <CastSection cast={cast} failed={castFailed} />
                {contentType === 'series' && <SeasonsSection seriesId={seriesId} seasons={seasons} />}
                {contentType === 'movie' && collectionId > 0 && (
                    <MovieCollectionSection collectionId={collectionId} movieId={movieId} />
                )}
                <p className="content-details__preview-label">Tasarım önizlemesi · Örnek içerik</p>
                <CommentsPreview />
                <SimilarContentPreview items={preview.similar} />
            </div>
            <ContentSidebar
                diary={preview.diary}
                rating={rating}
                voteCount={voteCount}
                providers={providers}
                providersFailed={providersFailed}
                providersLoading={providersLoading}
            />
        </div>
    );
}
