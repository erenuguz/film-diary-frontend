import {detailPreviewData} from '../../data/detailPreviewData';
import AboutSection from '../sections/AboutSection';
import ContentFacts from '../sections/ContentFacts';
import SeasonsPreview from '../sections/SeasonsPreview';
import CastPreview from '../sections/CastPreview';
import MediaPreview from '../sections/MediaPreview';
import CommentsPreview from '../sections/CommentsPreview';
import SimilarContentPreview from '../sections/SimilarContentPreview';
import ContentSidebar from '../sidebar/ContentSidebar';
import DetailSectionNav from './DetailSectionNav';
import './ContentDetails.css';

export default function ContentDetails({contentType, rating, voteCount}) {
    const preview = detailPreviewData[contentType];

    return (
        <>
            <DetailSectionNav hasSeasons={Boolean(preview.seasons)} />
            <div className="content-details">
                <div className="content-details__sections">
                    <div id="detail-overview" className="content-details__overview">
                        <p className="content-details__preview-label">Tasarım önizlemesi · Örnek içerik</p>
                        <AboutSection overview={preview.overview} />
                        <ContentFacts facts={preview.facts} />
                    </div>
                    {preview.seasons && <SeasonsPreview series={preview.seasons} />}
                    <CastPreview cast={preview.cast} />
                    <MediaPreview media={preview.media} />
                    <CommentsPreview />
                    <SimilarContentPreview items={preview.similar} />
                </div>
                <ContentSidebar
                    diary={preview.diary}
                    rating={rating}
                    voteCount={voteCount}
                />
            </div>
        </>
    );
}
