import Button from '@/components/ui/button/Button';
import ContentBackdrop from './backdrop/ContentBackdrop';
import ContentHeroInfo from './info/ContentHeroInfo';
import ContentPoster from './poster/ContentPoster';
import './ContentHero.css';

export default function ContentHero({content, contentType, message, failed, summaryRef, leadNames, retry, notFound}) {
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
                    {retry && <Button variant="secondary" size="small" onClick={retry}>Tekrar dene</Button>}
                    {notFound && <Button href="/discover" variant="secondary" size="small">Keşfet’e dön</Button>}
                </div>
            )}
        </section>
    );
}
