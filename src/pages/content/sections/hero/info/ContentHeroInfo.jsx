import ContentActions from './actions/ContentActions';
import ContentHeading from './heading/ContentHeading';
import ContentLeadCredits from './lead-credits/ContentLeadCredits';
import ContentMetadata from './metadata/ContentMetadata';
import ContentOverview from './overview/ContentOverview';
import './ContentHeroInfo.css';

export default function ContentHeroInfo({content, contentType, leadNames}) {
    return (
        <div className="content-summary__details">
            <ContentHeading title={content.title} />
            <ContentMetadata items={content.metadata} genres={content.genres} />
            <ContentLeadCredits leadNames={leadNames} contentType={contentType} />
            <ContentOverview overview={content.overview} />
            <ContentActions key={`${contentType}:${content.id}`} title={content.title} mediaType={contentType} tmdbId={content.id} posterUrl={content.posterUrl} />
        </div>
    );
}
