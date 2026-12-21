import HorizontalCardLayout from '../../shared/horizontal/HorizontalCardLayout';
import HorizontalCardInfo from '../../shared/horizontal/card-info/HorizontalCardInfo';
import {formatMovieRuntime} from '../../shared/formatMovieRuntime';

export default function MovieHorizontalCard({content, href, credits, failed, ...props}) {
    const facts = [
        content.releaseDate?.slice(0, 4) || content.year || '—',
        formatMovieRuntime(content.runtime),
    ].filter(Boolean).join(' · ');

    return (
        <HorizontalCardLayout content={content} href={href} contentType="movie" credits={credits} {...props}>
            <HorizontalCardInfo
                content={content}
                href={href}
                facts={facts}
                leadLabel="Yönetmen"
                credits={credits}
                failed={failed}
            />
        </HorizontalCardLayout>
    );
}
