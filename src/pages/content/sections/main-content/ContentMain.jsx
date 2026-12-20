import CastSection from './cast/CastSection';
import MovieCollectionSection from './collection/MovieCollectionSection';
import CommentsPreview from './comments/CommentsPreview';
import SeasonsSection from './seasons/SeasonsSection';
import SimilarContentPreview from './similar/SimilarContentPreview';
import './ContentMain.css';

export default function ContentMain({content, contentType, cast, castFailed, similar, collection, season}) {
    return (
        <div className="content-details__sections">
            <CastSection cast={cast} failed={castFailed} />
            {contentType === 'series' && <SeasonsSection {...season} />}
            {contentType === 'movie' && content.collectionId > 0 && (
                <MovieCollectionSection {...collection} movieId={content.id} />
            )}
            <p className="content-details__preview-label">Tasarım önizlemesi · Örnek içerik</p>
            <CommentsPreview />
            <SimilarContentPreview contentType={contentType} {...similar} />
        </div>
    );
}
