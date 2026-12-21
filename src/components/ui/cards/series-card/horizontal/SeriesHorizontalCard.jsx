import HorizontalCardLayout from '../../shared/horizontal/HorizontalCardLayout';
import HorizontalCardInfo from '../../shared/horizontal/card-info/HorizontalCardInfo';
import {formatSeriesYears} from '../../shared/formatSeriesYears';

const statusLabels = {
    'Returning Series': 'Devam ediyor',
    Ended: 'Final yaptı',
    Canceled: 'İptal edildi',
};

export default function SeriesHorizontalCard({content, href, credits, failed, ...props}) {
    const facts = [
        formatSeriesYears(content) || '—',
        content.numberOfSeasons > 0 ? `${content.numberOfSeasons} sezon` : '',
        content.numberOfEpisodes > 0 ? `${content.numberOfEpisodes} bölüm` : '',
    ].filter(Boolean).join(' · ');

    return (
        <HorizontalCardLayout content={content} href={href} contentType="series" credits={credits} {...props}>
            <HorizontalCardInfo
                content={content}
                href={href}
                facts={facts}
                leadLabel="Yaratıcı"
                statusLabel={Object.hasOwn(statusLabels, content.status) ? statusLabels[content.status] : null}
                credits={credits}
                failed={failed}
            />
        </HorizontalCardLayout>
    );
}
