import {Link} from 'react-router';
import SmallCardPoster from './card-poster/SmallCardPoster';
import SmallCardInfo from './card-info/SmallCardInfo';
import './SmallCard.css';

export default function SmallCard({href, title, image, year, rating}) {
    return (
        <Link className="small-card" to={href}>
            <SmallCardPoster image={image} rating={rating} />
            <SmallCardInfo title={title} year={year} />
        </Link>
    );
}
