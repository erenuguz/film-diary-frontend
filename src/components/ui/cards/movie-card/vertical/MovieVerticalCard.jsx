import VerticalCardLayout from '@/components/ui/cards/shared/vertical/VerticalCardLayout';
import VerticalCardInfo from '@/components/ui/cards/shared/vertical/card-info/VerticalCardInfo';
import {formatMovieRuntime} from '@/components/ui/cards/shared/utils/formatMovieRuntime';

export default function MovieVerticalCard({content, href, ...props}) {
    const facts = [
        content.releaseDate?.slice(0, 4) || content.year,
        formatMovieRuntime(content.runtime),
    ]
        .filter(Boolean)
        .join(' · ');

    return (
        <VerticalCardLayout
            content={content}
            href={href}
            contentType="movie"
            {...props}
        >
            <VerticalCardInfo content={content} href={href} facts={facts} />
        </VerticalCardLayout>
    );
}
