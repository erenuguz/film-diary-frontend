import './ContentOverview.css';

export default function ContentOverview({overview}) {
    if (!overview) {
        return null;
    }

    return (
        <section
            className="content-overview"
            aria-labelledby="content-overview-title"
        >
            <h2 id="content-overview-title">Konu</h2>
            <p>{overview}</p>
        </section>
    );
}
