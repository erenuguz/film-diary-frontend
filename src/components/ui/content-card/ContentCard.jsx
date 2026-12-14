import {useState} from 'react';
import CardPoster from './components/CardPoster';
import CardInfo from './components/CardInfo';
import './ContentCard.css';
import './variants/VerticalCard.css';
import './variants/HorizontalCard.css';
import CardCredits from './components/CardCredits';
import CardSidePanel from './components/CardSidePanel';
import {useCardCredits} from '@/features/catalog/hooks/useCardCredits';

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
    const {ref, credits, failed} = useCardCredits(
        contentType,
        content.id,
        layout === 'horizontal'
    );

    return (
        <article
            className={`content-card content-card--${layout}`}
            data-content-type={contentType}
            ref={ref}
        >
            <CardPoster
                title={content.title}
                posterUrl={content.posterUrl}
                rating={content.rating}
                href={href}
                favorite={favorite}
                onFavoriteToggle={() => setFavorite((current) => !current)}
                listed={listed}
                showOverlay={layout === 'vertical'}
                onListToggle={() => setListed((current) => !current)}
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
                    onListToggle={() => setListed((current) => !current)}
                    providers={credits?.providers ?? []}
                />
            )}
        </article>
    );
}
