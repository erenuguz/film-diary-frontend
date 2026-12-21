import {Link} from 'react-router';

export default function VerticalPosterImage({title, posterUrl, href}) {
    return (
        <Link
            className="vertical-poster__link"
            to={href}
            aria-label={`${title} detaylarını aç`}
        >
            {posterUrl ? (
                <img src={posterUrl} alt="" loading="lazy" decoding="async" />
            ) : (
                <span className="vertical-poster__empty">Afiş yok</span>
            )}
        </Link>
    );
}
