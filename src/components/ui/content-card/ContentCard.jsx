import CardCredits from './components/card-credits/CardCredits';
import CardInfo from './components/card-info/CardInfo';
import CardPoster from './components/card-poster/CardPoster';
import CardSidePanel from './components/card-side-panel/CardSidePanel';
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
    creditsRef,
    credits,
    providerList,
    failed,
    favorite,
    listed,
    onFavoriteToggle,
    onListToggle,
}) {
    const layout = variant === 'horizontal' ? 'horizontal' : 'vertical';

    return (
        <article
            className={`content-card content-card--${layout}`}
            data-content-type={contentType}
            ref={creditsRef}
            style={layout === 'horizontal' && content.backdropUrl
                ? {'--content-card-backdrop-image': `url(${JSON.stringify(content.backdropUrl)})`}
                : undefined}
        >
            <CardPoster
                title={content.title}
                posterUrl={content.posterUrl}
                rating={content.rating}
                voteCount={content.voteCount}
                href={href}
                favorite={favorite}
                onFavoriteToggle={onFavoriteToggle}
                listed={listed}
                showOverlay={layout === 'vertical'}
                onListToggle={onListToggle}
            />
            <CardInfo
                title={content.title}
                href={href}
                metadata={metadata}
                status={status}
                overview={layout === 'horizontal' ? content.overview : null}
                credits={
                    layout === 'horizontal' && (
                        <CardCredits
                            contentType={contentType}
                            credits={credits}
                            failed={failed}
                        />
                    )
                }
            />
            {layout === 'horizontal' && (
                <CardSidePanel
                    content={content}
                    href={href}
                    listed={listed}
                    onListToggle={onListToggle}
                    providerList={providerList}
                />
            )}
        </article>
    );
}
