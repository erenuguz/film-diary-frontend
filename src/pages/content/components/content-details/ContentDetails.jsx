import {detailPreviewData} from '../../data/detailPreviewData';
import CastSection from '../cast/CastSection';
import SeasonsPreview from '../sections/SeasonsPreview';
import CommentsPreview from '../sections/CommentsPreview';
import SimilarContentPreview from '../sections/SimilarContentPreview';
import ContentSidebar from '../sidebar/ContentSidebar';
import './ContentDetails.css';

export default function ContentDetails({contentType, rating, voteCount, cast, castFailed}) {
    const preview = detailPreviewData[contentType];

    return (
        <div className="content-details">
            <div className="content-details__sections">
                <CastSection cast={cast} failed={castFailed} />
                <p className="content-details__preview-label">Tasarım önizlemesi · Örnek içerik</p>
                {preview.seasons && <SeasonsPreview series={preview.seasons} />}
                <CommentsPreview />
                <SimilarContentPreview items={preview.similar} />
            </div>
            <ContentSidebar
                diary={preview.diary}
                rating={rating}
                voteCount={voteCount}
            />
        </div>
    );
}
