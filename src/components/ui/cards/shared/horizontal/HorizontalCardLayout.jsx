import HorizontalPoster from './card-poster/HorizontalPoster';
import CardSidePanel from './card-side-panel/CardSidePanel';
import './HorizontalCardBase.css';
import './HorizontalCard.css';

export default function HorizontalCardLayout({
    content,
    href,
    contentType,
    cardRef,
    credits,
    children,
    listed,
    onListToggle,
}) {
    const backdropStyle = content.backdropUrl
        ? {
              '--content-card-backdrop-image': `url(${JSON.stringify(content.backdropUrl)})`,
          }
        : undefined;

    return (
        <article
            className="content-card content-card--horizontal"
            data-content-type={contentType}
            ref={cardRef}
            style={backdropStyle}
        >
            <HorizontalPoster
                title={content.title}
                posterUrl={content.posterUrl}
                href={href}
                mediaType={contentType}
                tmdbId={content.id}
            />
            {children}
            <CardSidePanel
                content={content}
                href={href}
                listed={listed}
                onListToggle={onListToggle}
                providers={credits?.providers ?? []}
            />
        </article>
    );
}
