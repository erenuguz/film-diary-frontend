import VerticalPoster from './card-poster/VerticalPoster';
import VerticalCardInfo from './card-info/VerticalCardInfo';
import './VerticalCard.css';

export default function VerticalCard({
    content, href, contentType, cardRef,
    favorite, listed, onFavoriteToggle, onListToggle,
}) {
    return (
        <article className="content-card content-card--vertical" data-content-type={contentType} ref={cardRef}>
            <VerticalPoster
                title={content.title}
                posterUrl={content.posterUrl}
                href={href}
                favorite={favorite}
                onFavoriteToggle={onFavoriteToggle}
                rating={content.rating}
                voteCount={content.voteCount}
                listed={listed}
                onListToggle={onListToggle}
            />
            <VerticalCardInfo content={content} href={href} contentType={contentType} />
        </article>
    );
}
