import HorizontalCardLayout from '@/components/ui/cards/shared/horizontal/HorizontalCardLayout';
import HorizontalCardInfo from '@/components/ui/cards/shared/horizontal/card-info/HorizontalCardInfo';
import {formatMovieRuntime} from '@/components/ui/cards/shared/utils/formatMovieRuntime';

export default function MovieHorizontalCard({content, href, credits, failed, ...props}) {
    const facts = [
        content.releaseDate?.slice(0, 4) || content.year || '—',
        formatMovieRuntime(content.runtime),
    ].filter(Boolean).join(' · ');

    return (
        <HorizontalCardLayout
            content={content}
            href={href}
            contentType="movie"
            credits={credits}
            creditsFailed={failed}
            {...props}
        >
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
