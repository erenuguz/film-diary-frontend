import ContentPoster from './components/ContentPoster';
import ContentHeading from './components/ContentHeading';
import ContentMetadata from './components/ContentMetadata';
import ContentOverview from './components/ContentOverview';
import './ContentSummary.css';

export default function ContentSummary({content}) {
    return (
        <div className="content-summary">
            <ContentPoster
                posterUrl={content.posterUrl}
                title={content.title}
            />

            <div className="content-summary__details">
                <ContentHeading
                    title={content.title}
                    originalTitle={content.originalTitle}
                    typeLabel={content.typeLabel}
                />

                <ContentMetadata items={content.metadata} />

                <ContentOverview overview={content.overview} />
            </div>
        </div>
    );
}
