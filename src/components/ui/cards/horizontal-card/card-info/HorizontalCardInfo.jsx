import CardCredits from './card-credits/CardCredits';
import HorizontalCardMetadata from './card-metadata/HorizontalCardMetadata';
import CardOverview from './card-overview/CardOverview';
import './HorizontalCardInfo.css';

export default function HorizontalCardInfo({
    content, href, contentType, credits, failed,
}) {
    return (
        <div className="content-card-info">
            <HorizontalCardMetadata content={content} href={href} contentType={contentType} />
            <CardOverview overview={content.overview} />
            <CardCredits contentType={contentType} credits={credits} failed={failed} />
        </div>
    );
}
