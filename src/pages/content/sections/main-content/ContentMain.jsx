import CastSection from './cast/CastSection';
import ContentComments from './comments/ContentComments';
import MovieCollectionSection from './collection/MovieCollectionSection';
import SeasonsSection from './seasons/SeasonsSection';
import SimilarContentPreview from './similar/SimilarContentPreview';
import './ContentMain.css';

export default function ContentMain({cast, castLoading, castFailed, collectionId, contentType, contentId, seasons}) {
    return (
        <div className="content-details__sections">
            <CastSection cast={cast} loading={castLoading} failed={castFailed} />
            {contentType === 'series' && contentId > 0 && (
                <SeasonsSection key={contentId} seriesId={contentId} seasons={seasons} />
            )}
            {collectionId > 0 && (
                <MovieCollectionSection collectionId={collectionId} movieId={contentId} />
            )}
            {contentId > 0 && (
                <>
                    <SimilarContentPreview contentType={contentType} contentId={contentId} />
                    <ContentComments key={`${contentType}:${contentId}`} contentType={contentType} contentId={contentId} />
                </>
            )}
        </div>
    );
}
