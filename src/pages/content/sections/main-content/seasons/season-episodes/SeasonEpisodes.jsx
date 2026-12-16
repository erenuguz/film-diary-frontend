import Button from '@/components/ui/button/Button';
import {useSeriesSeason} from '@/features/catalog/hooks/useSeriesSeason';
import PreviewImage from '@/pages/content/components/preview-image/PreviewImage';
import './SeasonEpisodes.css';

const dateFormat = new Intl.DateTimeFormat('tr-TR', {
    dateStyle: 'medium',
    timeZone: 'UTC',
});

function formatAirDate(airDate) {
    if (!airDate) return '';
    const date = new Date(airDate);
    return Number.isNaN(date.getTime()) ? '' : dateFormat.format(date);
}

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
            {episodes.map(({id, number, title, runtime, airDate, stillUrl}) => (
                <li key={id}>
                    {stillUrl ? <PreviewImage src={stillUrl} /> : <span className="season-episodes__placeholder" aria-hidden="true" />}
                    <div className="season-episodes__description">
                        <strong>{title?.trim() || `${number}. Bölüm`}</strong>
                        <span>{[
                            `${number}. Bölüm`,
                            runtime > 0 ? `${runtime} dk` : '',
                            formatAirDate(airDate),
                        ].filter(Boolean).join(' · ')}</span>
                    </div>
                </li>
            ))}
        </ol>
    );
}
