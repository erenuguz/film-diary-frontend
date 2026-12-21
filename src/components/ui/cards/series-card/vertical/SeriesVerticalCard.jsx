import VerticalCardLayout from '../../shared/vertical/VerticalCardLayout';
import VerticalCardInfo from '../../shared/vertical/card-info/VerticalCardInfo';
import {formatSeriesYears} from '../../shared/formatSeriesYears';

export default function SeriesVerticalCard({content, href, ...props}) {
    const facts = [
        formatSeriesYears(content),
        content.numberOfSeasons > 0 ? `${content.numberOfSeasons} sezon` : '',
    ].filter(Boolean).join(' · ');

    return (
        <VerticalCardLayout content={content} href={href} {...props}>
            <VerticalCardInfo content={content} href={href} facts={facts} />
        </VerticalCardLayout>
    );
}
