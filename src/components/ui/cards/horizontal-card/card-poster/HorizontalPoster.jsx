import {Link} from 'react-router';
import CardFavorite from './card-favorite/CardFavorite';

export default function HorizontalPoster({title, posterUrl, href, favorite, onFavoriteToggle}) {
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
            <CardFavorite title={title} selected={favorite} onToggle={onFavoriteToggle} />
        </div>
    );
}
