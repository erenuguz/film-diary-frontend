import {useState} from 'react';
import CardPoster from './components/CardPoster';
import CardInfo from './components/CardInfo';
import './ContentCard.css';
import './variants/VerticalCard.css';
import './variants/HorizontalCard.css';

export default function ContentCard({
    content,
    href,
    contentType,
    variant = 'vertical',
    metadata,
    status,
}) {
    const [favorite, setFavorite] = useState(false);
    const [listed, setListed] = useState(false);
    const layout = variant === 'horizontal' ? 'horizontal' : 'vertical';

    return (
        <article className={`content-card content-card--${layout}`} data-content-type={contentType}>
            <CardPoster
                title={content.title}
                posterUrl={content.posterUrl}
                rating={content.rating}
                href={href}
                favorite={favorite}
                onFavoriteToggle={() => setFavorite((current) => !current)}
                listed={listed}
                onListToggle={() => setListed((current) => !current)}
            />
            <CardInfo
                title={content.title}
                href={href}
                metadata={metadata}
                status={status}
                overview={layout === 'horizontal' ? content.overview : null}
            />
        </article>
    );
}
