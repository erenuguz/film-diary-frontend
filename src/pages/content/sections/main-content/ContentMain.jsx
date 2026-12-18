import CastSection from './cast/CastSection';
import MovieCollectionSection from './collection/MovieCollectionSection';
import CommentsPreview from './comments/CommentsPreview';
import SeasonsSection from './seasons/SeasonsSection';
import SimilarContentPreview from './similar/SimilarContentPreview';
import './ContentMain.css';

export default function ContentMain({content, contentType, cast, castFailed}) {
    return (
        <div className="content-details__sections">
            <CastSection cast={cast} failed={castFailed} />
            {contentType === 'series' && <SeasonsSection seriesId={content.id} seasons={content.seasons} />}
            {contentType === 'movie' && content.collectionId > 0 && (
                <MovieCollectionSection collectionId={content.collectionId} movieId={content.id} />
            )}
            <p className="content-details__preview-label">Tasarım önizlemesi · Örnek içerik</p>
            <CommentsPreview />
            <SimilarContentPreview contentType={contentType} contentId={content.id} />
        </div>
    );
}
