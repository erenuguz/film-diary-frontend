import ContinueCard from './ContinueCard';
import {getContinueWatching} from '@/features/episodes/api/episodeProgressApi';
import {useEpisodeResource} from '@/features/episodes/hooks/useEpisodeResource';
import FeaturedContent from '../FeaturedContent';
import './ContinueWatching.css';

export default function ContinueWatching() {
    const {data, status, reload, signal} = useEpisodeResource(getContinueWatching);
    if (status === 'guest' || (data && !data.incomplete && !data.items.length)) return null;

    return (
        <div className="continue-watching">
            <FeaturedContent
                titleId="continue-watching-title"
                title="İzlemeye devam et"
                items={data?.items ?? []}
                loading={status === 'loading'}
                error={status === 'error' || data?.incomplete ? 'Sıradaki bölümler şu anda tam olarak yüklenemedi.' : null}
                onRetry={reload}
                renderCard={item => <ContinueCard key={item.seriesId+":"+item.next.season+":"+item.next.episode} item={item} signal={signal}/> }
                itemKey={({seriesId}) => seriesId}
            />
        </div>
    );
}
