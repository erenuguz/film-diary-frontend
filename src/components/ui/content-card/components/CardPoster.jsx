import {Link} from 'react-router';
import CardRating from './CardRating';
import CardFavorite from './CardFavorite';
import CardHoverActions from './CardHoverActions';
import './CardPoster.css';

export default function CardPoster({
    title,
    posterUrl,
    rating,
    href,
    favorite,
    onFavoriteToggle,
    listed,
    onListToggle,
    showOverlay = true,
}) {
    return (
        <div className="content-card-poster">
            <Link
                className="content-card-poster__link"
                to={href}
                aria-label={`${title} detaylarını aç`}
            >
                {posterUrl ? (
                    <img
                        className="content-card-poster__image"
                        src={posterUrl}
                        alt=""
                        loading="lazy"
                        decoding="async"
                    />
                ) : (
                    <span
                        className="content-card-poster__empty"
                        aria-hidden="true"
                    >
                        Afiş yok
                    </span>
                )}
            </Link>
            {showOverlay && <CardRating rating={rating} />}

            <CardFavorite
                title={title}
                selected={favorite}
                onToggle={onFavoriteToggle}
            />

            {showOverlay && (
                <CardHoverActions
                    href={href}
                    title={title}
                    listed={listed}
                    onListToggle={onListToggle}
                />
            )}
            <CardHoverActions
                href={href}
                title={title}
                listed={listed}
                onListToggle={onListToggle}
            />
        </div>
    );
}
