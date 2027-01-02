import ListPicker from '@/features/lists/components/list-picker/ListPicker';
import CardFavoriteButton from '../card-favorite-button/CardFavoriteButton';
import './CardActions.css';

const moreIcon = (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="5" cy="12" r="1.75" />
        <circle cx="12" cy="12" r="1.75" />
        <circle cx="19" cy="12" r="1.75" />
    </svg>
);

export default function CardActions({title, mediaType, tmdbId, posterUrl, className}) {
    return (
        <div className={`card-actions ${className}`}>
            <ListPicker
                mediaType={mediaType}
                tmdbId={tmdbId}
                posterUrl={posterUrl}
                variant="ghost"
                className="card-actions__button"
                menuTrigger={{label: `${title} liste işlemleri`, icon: moreIcon}}
            />
            <CardFavoriteButton
                title={title}
                mediaType={mediaType}
                tmdbId={tmdbId}
                className="card-actions__button"
            />
        </div>
    );
}
