import {Link} from 'react-router';
import './CollectionMovieCard.css';

export default function CollectionMovieCard({movie}) {
    const {id, title, posterUrl, releaseDate} = movie;

    return (
        <Link className="detail-collection__movie" to={`/movies/${id}`}>
            {posterUrl ? (
                <span className="detail-collection__poster" aria-hidden="true">
                    <img
                        src={posterUrl}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        onError={(event) => { event.currentTarget.hidden = true; }}
                    />
                </span>
            ) : (
                <span className="detail-collection__placeholder" aria-hidden="true" />
            )}
            <strong>{title}</strong>
            {releaseDate && <span>{releaseDate.slice(0, 4)}</span>}
        </Link>
    );
}
