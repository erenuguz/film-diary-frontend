import HorizontalPosterImage from './card-image/HorizontalPosterImage';
import CardFavorite from './card-favorite/CardFavorite';

export default function HorizontalPoster({title, posterUrl, href}) {
    return (
        <div className="content-card-poster">
            <HorizontalPosterImage title={title} posterUrl={posterUrl} href={href} />
            <CardFavorite />
        </div>
    );
}
