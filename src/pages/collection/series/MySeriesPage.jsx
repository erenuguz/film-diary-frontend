import {useEffect, useState} from 'react';
import {getTrackedSeries} from '@/features/episodes/api/episodeProgressApi';
import {useEpisodeResource} from '@/features/episodes/hooks/useEpisodeResource';
import {getSeriesDetails} from '@/features/catalog/api/seriesApi';
import {Link} from 'react-router';
import Button from '@/components/ui/button/Button';
import EmptyState from '@/components/ui/empty-state/EmptyState';
import ErrorState from '@/components/ui/error-state/ErrorState';
import Skeleton from '@/components/ui/skeleton/Skeleton';
import FallbackImage from '@/components/ui/fallback-image/FallbackImage';
import {useEpisodeProgress} from '@/features/episodes/hooks/useEpisodeProgress';
import SeriesTrackingPanel from '@/features/episodes/components/SeriesTrackingPanel';
import './MySeriesPage.css';

function TrackedSeries({seriesId}) {
    const [title, setTitle] = useState(null);
    const progress = useEpisodeProgress(seriesId);
    useEffect(() => {
        const controller = new AbortController();
        getSeriesDetails(seriesId, controller.signal).then(setTitle, () => {});
        return () => controller.abort();
    }, [seriesId]);
    return <article className="my-series__item">
        <Link to={`/series/${seriesId}`} className="my-series__identity">
            <FallbackImage src={title?.posterUrl} alt="" kind="tv" />
            <h2>{title?.title || 'Dizi #' + seriesId}</h2>
        </Link>
        <SeriesTrackingPanel seriesId={seriesId} progress={progress} />
    </article>;
}

export default function MySeriesPage() {
    const {status, data, reload} = useEpisodeResource(getTrackedSeries);
    const [filter, setFilter] = useState('all');
    return <section className="collection-page my-series">
        <h1>Dizilerim</h1>
        {status === 'loading' && <Skeleton variant="landscape" count={2} />}
        {status === 'error' && <ErrorState onRetry={reload} />}
        {status === 'ready' && data?.length === 0 && <EmptyState title="Henüz takip ettiğin dizi yok"><Button href="/discover?category=series">Dizileri keşfet</Button></EmptyState>}
        {status === 'ready' && data?.length > 0 && <>
            <div className="my-series__filters" role="group" aria-label="Takip tercihi">
                {[['all','Tümü'],['active','Aktif takip'],['paused','Ara verdim'],['dropped','Bıraktım']].map(([value,label]) =>
                    <Button key={value} variant="secondary" size="small" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</Button>)}
            </div>
            {data.filter(item => filter === 'all' || item.preference === filter).map(item => <TrackedSeries key={item.seriesId} seriesId={item.seriesId}/>)}
        </>}
    </section>;
}
