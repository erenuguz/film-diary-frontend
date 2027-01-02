import CardFavoriteButton from '@/components/ui/cards/shared/card-favorite-button/CardFavoriteButton';
import ListPicker from '@/features/lists/components/list-picker/ListPicker';
import Button from '@/components/ui/button/Button';
import WatchlistButton from '@/features/watchlist/components/watchlist-button/WatchlistButton';
import WatchedButton from '@/features/watched/components/watched-button/WatchedButton';
import ShareButton from './components/share-button/ShareButton';
import TrailerLink from './components/trailer-link/TrailerLink';
import './ContentActions.css';

export default function ContentActions({mediaType, tmdbId, posterUrl, title}) {
    return (
        <div className="content-actions">
            <WatchlistButton mediaType={mediaType} tmdbId={tmdbId} />
            {mediaType === 'movie' ? <WatchedButton mediaType={mediaType} tmdbId={tmdbId} /> : <Button size="small" variant="secondary" onClick={() => document.getElementById('detail-seasons')?.scrollIntoView({block:'start'})}>Sezonlar ve takip</Button>}
            <CardFavoriteButton mediaType={mediaType} tmdbId={tmdbId} title={title} variant="secondary" />
            <TrailerLink mediaType={mediaType} tmdbId={tmdbId} />
            <ListPicker mediaType={mediaType} tmdbId={tmdbId} posterUrl={posterUrl} variant="secondary" />
            <ShareButton />
        </div>
    );
}
