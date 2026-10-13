import './ResultsSummary.css';

export default function ResultsSummary({title, count, contentLabel}) {
    return (
        <div className="discover-summary">
            <h2 className="discover-summary__title">{title}</h2>

            <p className="discover-summary__count">
                {count} {contentLabel} bulundu
            </p>
        </div>
    );
}
