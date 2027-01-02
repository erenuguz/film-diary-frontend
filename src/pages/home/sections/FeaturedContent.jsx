import Button from '@/components/ui/button/Button';
import {Link} from 'react-router';
import './FeaturedContent.css';

export default function FeaturedContent({
    titleId,
    title,
    discoverHref,
    items,
    loading,
    error,
    onRetry,
    loadingMessage,
    emptyMessage,
    renderCard,
    itemKey = (item) => item.id,
}) {
    return (
        <section className="featured-content" aria-labelledby={titleId}>
            <div className="featured-content__inner">
                <div className="featured-content__heading">
                    <h2 id={titleId} className="featured-content__title">
                        {title}
                    </h2>
                    {discoverHref && (
                        <Link className="featured-content__link" to={discoverHref}>
                            Tümünü Gör <span aria-hidden="true">→</span>
                        </Link>
                    )}
                </div>

                {loading && (
                    <p className="featured-content__status" role="status">
                        {loadingMessage}
                    </p>
                )}

                {error && (
                    <div className="featured-content__status">
                        <p role="alert">{error}</p>
                        <Button variant="secondary" size="small" onClick={onRetry}>Tekrar dene</Button>
                    </div>
                )}

                {!loading && !error && items.length === 0 && (
                    <p className="featured-content__status">{emptyMessage}</p>
                )}

                {items.length > 0 && (
                    <ul className="featured-content__grid">
                        {items.map((item) => (
                            <li key={itemKey(item)}>{renderCard(item)}</li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}
