export default function CardOverview({overview}) {
    return overview?.trim() ? <p className="content-card-info__overview">{overview}</p> : null;
}
