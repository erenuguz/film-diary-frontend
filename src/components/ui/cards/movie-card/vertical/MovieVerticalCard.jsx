import VerticalCardLayout from '../../shared/vertical/VerticalCardLayout';
import VerticalCardInfo from '../../shared/vertical/card-info/VerticalCardInfo';
import {formatMovieRuntime} from '../../shared/formatMovieRuntime';

export default function MovieVerticalCard({content, href, ...props}) {
    const facts = [
        content.releaseDate?.slice(0, 4) || content.year,
        formatMovieRuntime(content.runtime),
    ].filter(Boolean).join(' · ');

    return (
        <VerticalCardLayout content={content} href={href} {...props}>
            <VerticalCardInfo content={content} href={href} facts={facts} />
        </VerticalCardLayout>
    );
}
