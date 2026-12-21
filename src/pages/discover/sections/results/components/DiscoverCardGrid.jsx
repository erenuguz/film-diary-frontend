import MovieVerticalCard from '@/components/ui/cards/movie-card/vertical/MovieVerticalCard';
import SeriesVerticalCard from '@/components/ui/cards/series-card/vertical/SeriesVerticalCard';
import DiscoverHorizontalCard from './DiscoverHorizontalCard';
import './DiscoverContentGrid.css';

export default function DiscoverCardGrid({items, contentType, view}) {
    const isSeries = contentType === 'series';
    const isList = view === 'list';
    const VerticalCard = isSeries ? SeriesVerticalCard : MovieVerticalCard;
    const Card = isList ? DiscoverHorizontalCard : VerticalCard;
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
