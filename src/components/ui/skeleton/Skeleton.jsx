import './Skeleton.css';

export default function Skeleton({variant = 'poster', count = 1, label = 'İçerikler yükleniyor'}) {
    return <div className={`skeleton-group skeleton-group--${variant}`} role="status" aria-label={label}>
        {Array.from({length: count}, (_, index) => <div className="skeleton-item" key={index} aria-hidden="true">
            <span className="skeleton-item__shape" />
            <span className="skeleton-item__line" />
            <span className="skeleton-item__line skeleton-item__line--short" />
        </div>)}
    </div>;
}
