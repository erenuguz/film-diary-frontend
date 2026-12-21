import VerticalPoster from './card-poster/VerticalPoster';
import VerticalCardInfo from './card-info/VerticalCardInfo';
import './VerticalCard.css';

export default function VerticalCard({
    content,
    contentType = 'movie',
    href,
    cardRef,
    favorite = false,
    listed = false,
    onFavoriteToggle,
    onListToggle,
}) {
    return (
        <article className="vertical-card" ref={cardRef}>
            <VerticalPoster
                title={content.title}
                posterUrl={content.posterUrl}
                rating={content.rating}
                voteCount={content.voteCount}
                href={href}
                favorite={favorite}
                listed={listed}
                onFavoriteToggle={onFavoriteToggle}
                onListToggle={onListToggle}
            />

            <VerticalCardInfo
                content={content}
                contentType={contentType}
                href={href}
            />
        </article>
    );
}
