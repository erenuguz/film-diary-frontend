import CardFavoriteButton from '@/components/ui/cards/shared/card-favorite-button/CardFavoriteButton';
import ListPicker from '@/features/lists/components/list-picker/ListPicker';
import WatchedButton from '@/features/watched/components/watched-button/WatchedButton';
import ShareButton from './components/share-button/ShareButton';
import TrailerLink from './components/trailer-link/TrailerLink';
import './ContentActions.css';

export default function ContentActions({mediaType, tmdbId, posterUrl, title}) {
    return (
        <div className="content-actions">
            <TrailerLink mediaType={mediaType} tmdbId={tmdbId} />
            <ListPicker mediaType={mediaType} tmdbId={tmdbId} posterUrl={posterUrl} variant="secondary" />
            <WatchedButton mediaType={mediaType} tmdbId={tmdbId} />
            <CardFavoriteButton mediaType={mediaType} tmdbId={tmdbId} title={title}
                className="content-actions__icon" variant="secondary" size="small" />
            <ShareButton />
        </div>
    );
}
