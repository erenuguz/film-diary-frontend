import ContentBackdrop from './backdrop/ContentBackdrop';
import ContentHeroInfo from './info/ContentHeroInfo';
import ContentPoster from './poster/ContentPoster';
import './ContentHero.css';

export default function ContentHero({content, contentType, message, failed, summaryRef, leadNames}) {
    return (
        <section
            className="content-banner"
            aria-labelledby={content ? 'content-title' : undefined}
        >
            <ContentBackdrop url={content?.backdropUrl} />
            {content ? (
                <div className="content-summary" ref={summaryRef}>
                    <ContentPoster posterUrl={content.posterUrl} title={content.title} />
                    <ContentHeroInfo content={content} contentType={contentType} leadNames={leadNames} />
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
