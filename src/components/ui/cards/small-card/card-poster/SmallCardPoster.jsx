import SmallCardImage from './card-image/SmallCardImage';
import SmallCardRating from './card-rating/SmallCardRating';
import './SmallCardPoster.css';

export default function SmallCardPoster({image, rating}) {
    return (
        <div className="small-card__visual">
            <SmallCardImage image={image} />
            <SmallCardRating rating={rating} />
        </div>
    );
}
