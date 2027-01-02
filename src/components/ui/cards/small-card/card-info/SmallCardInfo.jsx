import './SmallCardInfo.css';

export default function SmallCardInfo({title, subtitle}) {
    return (
        <div className="small-card__info">
            <strong>{title}</strong>
            {subtitle && <span className="small-card__subtitle">{subtitle}</span>}
        </div>
    );
}
