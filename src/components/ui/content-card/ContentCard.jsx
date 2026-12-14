import CardCredits from './components/CardCredits';
import CardInfo from './components/CardInfo';
import CardPoster from './components/CardPoster';
import CardSidePanel from './components/CardSidePanel';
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
                backdropUrl={
                    layout === 'horizontal' ? content.backdropUrl : null
                }
            />
            {layout === 'horizontal' && (
                <CardSidePanel
                    content={content}
                    href={href}
                    listed={listed}
                    onListToggle={onListToggle}
                    providers={credits?.providers ?? []}
                />
            )}
        </article>
    );
}
