import CardCredits from './card-credits/CardCredits';
import HorizontalCardMetadata from './card-metadata/HorizontalCardMetadata';
import CardOverview from './card-overview/CardOverview';
import './HorizontalCardInfo.css';

export default function HorizontalCardInfo({
    title, href, metadata, status, overview, contentType, credits, failed,
}) {
    return (
        <div className="content-card-info">
            <HorizontalCardMetadata title={title} href={href} metadata={metadata} status={status} />
            <CardOverview overview={overview} />
            <CardCredits contentType={contentType} credits={credits} failed={failed} />
        </div>
    );
}
