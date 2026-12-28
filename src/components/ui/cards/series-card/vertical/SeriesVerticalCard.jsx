import VerticalCardLayout from '@/components/ui/cards/shared/vertical/VerticalCardLayout';
import VerticalCardInfo from '@/components/ui/cards/shared/vertical/card-info/VerticalCardInfo';
import {formatSeriesYears} from '@/components/ui/cards/shared/utils/formatSeriesYears';

export default function SeriesVerticalCard({content, href, ...props}) {
    const facts = [
        formatSeriesYears(content),
        content.numberOfSeasons > 0 ? `${content.numberOfSeasons} sezon` : '',
    ]
        .filter(Boolean)
        .join(' · ');

    return (
        <VerticalCardLayout
            content={content}
            href={href}
            contentType="series"
            {...props}
        >
            <VerticalCardInfo content={content} href={href} facts={facts} />
        </VerticalCardLayout>
    );
}
