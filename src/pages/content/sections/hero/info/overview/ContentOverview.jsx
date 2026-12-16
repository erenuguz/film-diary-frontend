import './ContentOverview.css';

export default function ContentOverview({overview}) {
    return overview?.trim() ? <p className="content-overview">{overview}</p> : null;
}
