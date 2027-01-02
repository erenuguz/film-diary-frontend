import SmallCard from '@/components/ui/cards/small-card/SmallCard';
import {getContinueWatching} from '@/features/episodes/api/episodeProgressApi';
import {useEpisodeResource} from '@/features/episodes/hooks/useEpisodeResource';
import {episodeHref} from '@/features/episodes/utils/episodeLinks';
import FeaturedContent from '../FeaturedContent';
import './ContinueWatching.css';

export default function ContinueWatching() {
    const {data, status, reload} = useEpisodeResource(getContinueWatching);
    if (status === 'guest' || status === 'loading' || (data && !data.incomplete && !data.items.length)) return null;

    return (
        <div className="continue-watching">
            <FeaturedContent
                titleId="continue-watching-title"
                title="İzlemeye devam et"
                items={data?.items ?? []}
                error={status === 'error' || data?.incomplete ? 'Sıradaki bölümler şu anda tam olarak yüklenemedi.' : null}
                onRetry={reload}
                renderCard={({seriesId, title, posterUrl, next}) => (
                    <SmallCard title={title} image={posterUrl} subtitle={`Sezon ${next.season} · Bölüm ${next.episode}`}
                        href={episodeHref(seriesId, next)} />
                )}
                itemKey={({seriesId}) => seriesId}
            />
        </div>
    );
}
