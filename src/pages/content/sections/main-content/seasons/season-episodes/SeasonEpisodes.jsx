import Skeleton from '@/components/ui/skeleton/Skeleton';
import EmptyState from '@/components/ui/empty-state/EmptyState';
import ErrorState from '@/components/ui/error-state/ErrorState';
import EpisodeItem from './episode-item/EpisodeItem';
import './SeasonEpisodes.css';

export default function SeasonEpisodes({episodes, loading, failed, retry, season, watched, status, pending, onWatched, onThrough}) {
    if (loading) return <Skeleton variant="text" count={4}/>;

    if (failed) return <ErrorState title="Bölümler yüklenemedi" onRetry={retry}/>;

    if (!episodes.length) return <EmptyState title="Bu sezon için bölüm bilgisi bulunamadı"/>;

    return (
        <ol className="season-episodes" aria-label="Sezonun bölümleri">
            {episodes.map((episode) => (
                <EpisodeItem key={episode.id} episode={episode} season={season} watched={watched.has(episode.number)}
                    status={status} pending={pending} onWatched={onWatched} onThrough={onThrough} />
            ))}
        </ol>
    );
}
