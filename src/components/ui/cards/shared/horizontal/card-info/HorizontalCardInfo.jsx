import CardCredits from './card-credits/CardCredits';
import HorizontalCardMetadata from './card-metadata/HorizontalCardMetadata';
import CardOverview from './card-overview/CardOverview';
import './HorizontalCardInfo.css';

export default function HorizontalCardInfo({
    content, href, facts, statusLabel, leadLabel, credits, failed,
}) {
    return (
        <div className="content-card-info">
            <HorizontalCardMetadata content={content} href={href} facts={facts} statusLabel={statusLabel} />
            <CardOverview overview={content.overview} />
            <CardCredits label={leadLabel} credits={credits} failed={failed} />
        </div>
    );
}
