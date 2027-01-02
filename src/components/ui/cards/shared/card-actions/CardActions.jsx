import Icon from '@/components/ui/icon/Icon';
import ListPicker from '@/features/lists/components/list-picker/ListPicker';
import CardFavoriteButton from '../card-favorite-button/CardFavoriteButton';
import './CardActions.css';

const moreIcon = <Icon name="more" filled/>;

export default function CardActions({title, mediaType, tmdbId, posterUrl, className}) {
    return (
        <div className={`card-actions ${className}`}>
            <ListPicker
                mediaType={mediaType}
                tmdbId={tmdbId}
                posterUrl={posterUrl}
                variant="ghost"
                className="card-actions__button card-actions__menu"
                menuTrigger={{label: `${title} liste işlemleri`, icon: moreIcon}}
            />
            <CardFavoriteButton
                title={title}
                mediaType={mediaType}
                tmdbId={tmdbId}
                className="card-actions__button card-actions__favorite"
            />
        </div>
    );
}
