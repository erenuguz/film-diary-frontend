import VerticalPoster from './card-poster/VerticalPoster';
import './VerticalCard.css';

export default function VerticalCardLayout({
    content,
    children,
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

            {children}
        </article>
    );
}
