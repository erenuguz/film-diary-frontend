import {Link} from 'react-router';

export default function HorizontalPosterImage({title, posterUrl, href}) {
    return (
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
                <span className="content-card-poster__empty" aria-hidden="true">
                    Afiş yok
                </span>
            )}
        </Link>
    );
}
