import ContentBackdrop from './components/content-backdrop/ContentBackdrop';
import ContentPoster from './components/content-poster/ContentPoster';
import ContentHeading from './components/content-heading/ContentHeading';
import ContentMetadata from './components/content-metadata/ContentMetadata';
import ContentOverview from './components/content-overview/ContentOverview';
import ContentActions from './components/content-actions/ContentActions';
import './ContentSummary.css';

export default function ContentSummary({content, contentType, message, failed, summaryRef, leadNames = []}) {
    const initials = leadNames[0]?.trim().split(/\s+/).slice(0, 2)
        .map((part) => part[0]).join('').toLocaleUpperCase('tr-TR');

    return (
        <section
            className="content-banner"
            aria-labelledby={content ? 'content-title' : undefined}
        >
            <ContentBackdrop url={content?.backdropUrl} />
            {content ? (
                <div className="content-summary" ref={summaryRef}>
                    <ContentPoster posterUrl={content.posterUrl} title={content.title} />

                    <div className="content-summary__details">
                        <ContentHeading title={content.title} />
                        <ContentMetadata items={content.metadata} genres={content.genres} />
                        {leadNames.length > 0 && (
                            <div className="content-summary__lead">
                                <span className="content-summary__lead-mark" aria-hidden="true">
                                    {initials}
                                </span>
                                <p>
                                    <span>{contentType === 'series' ? 'Yaratıcı' : 'Yönetmen'}</span>
                                    <strong>{leadNames.join(', ')}</strong>
                                </p>
                            </div>
                        )}
                        <ContentOverview overview={content.overview} />
                        <ContentActions />
                    </div>
                </div>
            ) : (
                <div className="content-banner__state">
                    <p className="content-summary__message" role={failed ? 'alert' : 'status'}>
                        {message}
                    </p>
                </div>
            )}
        </section>
    );
}
