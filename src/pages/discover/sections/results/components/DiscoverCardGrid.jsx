import HorizontalCard from '@/components/ui/cards/horizontal-card/HorizontalCard';
import VerticalCard from '@/components/ui/cards/vertical-card/VerticalCard';
import './DiscoverContentGrid.css';

export default function DiscoverCardGrid({items, contentType, view}) {
    const isSeries = contentType === 'series';
    const isList = view === 'list';
    const Card = isList ? HorizontalCard : VerticalCard;
    const resource = isSeries ? 'series' : 'movies';
    const categoryClass = isSeries ? 'discover-series-list' : 'discover-movie-grid';
    const listClass = isList ? ' discover-content-grid--list' : '';

    return (
        <div className={`discover-content-grid ${categoryClass}${listClass}`}>
            {items.map((item) => (
                <Card
                    key={`${contentType}:${item.id}`}
                    content={item}
                    contentType={contentType}
                    href={`/${resource}/${item.id}`}
                />
            ))}
        </div>
    );
}
