import HorizontalPosterImage from './card-image/HorizontalPosterImage';
import CardFavoriteButton from '../../CardFavoriteButton';

export default function HorizontalPoster({title, posterUrl, href}) {
    return (
        <div className="content-card-poster">
            <HorizontalPosterImage title={title} posterUrl={posterUrl} href={href} />
            <CardFavoriteButton title={title} className="content-card-favorite" />
        </div>
    );
}
