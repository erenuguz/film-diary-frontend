import CardRatingSummary from './rating-summary/CardRatingSummary';
import CardPanelActions from './card-actions/CardPanelActions';
import CardPlatforms from './card-platforms/CardPlatforms';
import './CardSidePanel.css';

export default function CardSidePanel({content, href, listed, onListToggle, providerList}) {
    return (
        <div className="card-side-panel">
            <CardRatingSummary rating={content.rating} voteCount={content.voteCount} />
            <CardPanelActions href={href} listed={listed} onListToggle={onListToggle} />
            <CardPlatforms providerList={providerList} />
        </div>
    );
}
