import {Link} from 'react-router';
import FallbackImage from '@/components/ui/fallback-image/FallbackImage';

export default function HorizontalPosterImage({title, posterUrl, href}) {
    return (
        <Link className="content-card-poster__link" to={href} aria-label={`${title} detaylarını aç`}>
            <FallbackImage src={posterUrl} className="content-card-poster__image" alt="" loading="lazy" decoding="async"
                fallback={<span className="content-card-poster__empty">Afiş yok</span>} />
        </Link>
    );
}
