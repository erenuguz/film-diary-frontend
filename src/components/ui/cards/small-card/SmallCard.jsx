import {Link} from 'react-router';
import './SmallCard.css';

const ratingFormat = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
});

export default function SmallCard({href, title, image, year, rating}) {
    return (
        <Link className="small-card" to={href}>
            <div className="small-card__visual">
                <span className="small-card__image" aria-hidden="true">
                    {image && (
                        <img
                            src={image}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            onError={(event) => { event.currentTarget.hidden = true; }}
                        />
                    )}
                </span>
                {Number.isFinite(rating) && (
                    <span className="small-card__score">★ {ratingFormat.format(rating)}</span>
                )}
            </div>
            <strong>{title}</strong>
            {year && <span className="small-card__year">{year}</span>}
        </Link>
    );
}
