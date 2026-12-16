import {Link} from 'react-router';
import PreviewImage from '@/pages/content/components/preview-image/PreviewImage';

export default function CollectionMovieCard({movie}) {
    const {id, title, posterUrl, releaseDate} = movie;

    return (
        <Link className="detail-collection__movie" to={`/movies/${id}`}>
            {posterUrl ? (
                <PreviewImage src={posterUrl} />
            ) : (
                <span className="detail-collection__placeholder" aria-hidden="true" />
            )}
            <strong>{title}</strong>
            {releaseDate && <span>{releaseDate.slice(0, 4)}</span>}
        </Link>
    );
}
