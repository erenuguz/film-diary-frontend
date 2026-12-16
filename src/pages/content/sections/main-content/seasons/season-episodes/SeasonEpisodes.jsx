import Button from '@/components/ui/button/Button';
import {useSeriesSeason} from '@/features/catalog/hooks/useSeriesSeason';
import EpisodeItem from './episode-item/EpisodeItem';
import './SeasonEpisodes.css';

export default function SeasonEpisodes({seriesId, seasonNumber}) {
    const {episodes, loading, failed, retry} = useSeriesSeason(seriesId, seasonNumber);

    if (loading) return <p className="detail-seasons__message" role="status">Bölümler yükleniyor…</p>;

    if (failed) {
        return (
            <div className="season-episodes__retry">
                <p className="detail-seasons__message" role="status">Bölümler şu anda alınamadı.</p>
                <Button onClick={retry} variant="secondary" size="small">Tekrar dene</Button>
            </div>
        );
    }

    if (!episodes.length) return <p className="detail-seasons__message">Bu sezon için bölüm bilgisi bulunamadı.</p>;

    return (
        <ol className="season-episodes" aria-label="Sezonun bölümleri">
            {episodes.map((episode) => (
                <EpisodeItem key={episode.id} episode={episode} />
            ))}
        </ol>
    );
}
