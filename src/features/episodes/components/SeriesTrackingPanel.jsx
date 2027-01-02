import Button from '@/components/ui/button/Button';
import Badge from '@/components/ui/badge/Badge';
import Select from '@/components/ui/input/Select';
import {Link} from 'react-router';
import {episodeHref} from '../utils/episodeLinks';
import './SeriesTrackingPanel.css';

const labels = {not_started: 'Başlamadım', watching: 'İzliyorum', caught_up: 'Güncelim', completed: 'Tamamlandı', paused: 'Ara verdim', dropped: 'Bıraktım', unknown: 'İlerleme doğrulanamadı'};

export default function SeriesTrackingPanel({seriesId, progress}) {
    if (progress.status === 'guest') return <Button popoverTarget="header-login-popover">Diziyi takip etmek için giriş yap</Button>;
    if (progress.status === 'loading') return <p role="status">İzleme ilerlemen yükleniyor…</p>;
    if (progress.status === 'error') return <Button variant="secondary" onClick={progress.reload}>İlerlemeyi tekrar yükle</Button>;
    const data = progress.data;
    if (!data) return null;
    return <div className="series-tracking-panel">
        <div className="series-tracking-panel__heading"><h3>İzleme ilerlemen</h3><Badge tone="accent">{labels[data.status] || 'İzleme durumu'}</Badge></div>
        {data.total != null && data.total > 0 && <div>
            <progress value={data.watchedCount} max={data.total} aria-label="Dizi izleme ilerlemesi" />
            <p>{data.watchedCount} / {data.total} yayınlanmış bölüm</p>
        </div>}
        {data.incomplete && <p role="status">Bölüm verilerinin tamamı doğrulanamadı.</p>}
        <label>Takip tercihi
            <Select value={data.preference ?? ''} disabled={progress.pending}
                onChange={event => progress.setTracking(event.target.value)}>
                <option value="" disabled>Takip durumunu seç</option>
                <option value="active">İzliyorum</option><option value="paused">Ara verdim</option><option value="dropped">Bıraktım</option>
            </Select>
        </label>
        {data.next && data.status !== 'paused' && data.status !== 'dropped' && <div className="series-tracking-panel__next">
            <p>Sıradaki: {data.next.season}. Sezon · {data.next.episode}. Bölüm</p>
            <Link to={episodeHref(seriesId, data.next)}>Bölüme git</Link>
            <Button size="small" loading={progress.pending} onClick={() => progress.setWatched(data.next.season, data.next.episode, true)}>Bölümü izledim</Button>
        </div>}
    </div>;
}
