import './SmallCardInfo.css';

export default function SmallCardInfo({title, year}) {
    return (
        <div className="small-card__info">
            <strong>{title}</strong>
            {year && <span className="small-card__year">{year}</span>}
        </div>
    );
}
