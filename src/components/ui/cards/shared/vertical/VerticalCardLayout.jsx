import VerticalPoster from './card-poster/VerticalPoster';
import './VerticalCard.css';

export default function VerticalCardLayout({
    content,
    children,
    href,
    cardRef,
    contentType,
}) {
    return (
        <article className="vertical-card" ref={cardRef}>
            <VerticalPoster
                title={content.title}
                posterUrl={content.posterUrl}
                rating={content.rating}
                voteCount={content.voteCount}
                href={href}
                mediaType={contentType}
                tmdbId={content.id}
            />

            {children}
        </article>
    );
}
