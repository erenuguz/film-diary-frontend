import {Link} from 'react-router';
import CardFavorite from './card-favorite/CardFavorite';
import CardRating from './card-rating/CardRating';
import CardActionsMenu from './card-actions-menu/CardActionsMenu';

export default function VerticalPoster({title, posterUrl, href, favorite, onFavoriteToggle, rating, voteCount, listed, onListToggle}) {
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
            <CardRating rating={rating} voteCount={voteCount} />
            <CardFavorite title={title} selected={favorite} onToggle={onFavoriteToggle} />
            <CardActionsMenu href={href} title={title} listed={listed} onListToggle={onListToggle} />
        </div>
    );
}
