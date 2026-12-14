import MediaHero from '@/components/ui/media-hero/MediaHero';
import {useCardCredits} from '@/features/catalog/hooks/useCardCredits';
import ContentPoster from './components/ContentPoster';
import ContentHeading from './components/ContentHeading';
import ContentMetadata from './components/ContentMetadata';
import ContentOverview from './components/ContentOverview';
import ContentActions from './components/ContentActions';
import './ContentSummary.css';

export default function ContentSummary({content, contentType, message, failed}) {
    const {ref, credits} = useCardCredits(contentType, content?.id, Boolean(content));
    const leadNames = credits?.leadNames?.join(', ');

    return (
        <MediaHero backdropUrl={content?.backdropUrl} labelledBy={content ? 'content-title' : undefined}>
            {content ? (
                <div className="content-summary" ref={ref}>
                    <ContentPoster posterUrl={content.posterUrl} title={content.title} />

                    <div className="content-summary__details">
                        <ContentHeading
                            title={content.title}
                            originalTitle={content.originalTitle}
                            typeLabel={content.typeLabel}
                        />
                        <ContentMetadata items={content.metadata} genres={content.genres} />
                        {leadNames && (
                            <p className="content-summary__lead">
                                <strong>{contentType === 'series' ? 'Yaratıcı' : 'Yönetmen'}</strong>
                                {' · '}{leadNames}
                            </p>
                        )}
                        <ContentOverview overview={content.overview} />
                        <ContentActions />
                    </div>
                </div>
            ) : (
                <p className="content-summary__message" role={failed ? 'alert' : 'status'}>
                    {message}
                </p>
            )}
        </MediaHero>
    );
}
