import HorizontalPoster from './card-poster/HorizontalPoster';
import HorizontalCardInfo from './card-info/HorizontalCardInfo';
import CardSidePanel from './card-side-panel/CardSidePanel';
import './HorizontalCard.css';

export default function HorizontalCard({
    content, href, contentType, metadata, status, cardRef, credits,
    providerList, failed, favorite, listed, onFavoriteToggle, onListToggle,
}) {
    const backdropStyle = content.backdropUrl
        ? {'--content-card-backdrop-image': `url(${JSON.stringify(content.backdropUrl)})`}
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
                favorite={favorite}
                onFavoriteToggle={onFavoriteToggle}
            />
            <HorizontalCardInfo
                title={content.title}
                href={href}
                metadata={metadata}
                status={status}
                overview={content.overview}
                contentType={contentType}
                credits={credits}
                failed={failed}
            />
            <CardSidePanel content={content} href={href} listed={listed} onListToggle={onListToggle} providerList={providerList} />
        </article>
    );
}
