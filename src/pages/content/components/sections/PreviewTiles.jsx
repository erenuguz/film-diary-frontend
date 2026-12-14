import PreviewImage from './PreviewImage';
import './PreviewTiles.css';

export default function PreviewTiles({items, variant}) {
    return (
        <ul className={`detail-preview-tiles detail-preview-tiles--${variant}`}>
            {items.map(({title, caption, image, rating}, index) => (
                <li key={title}>
                    <div className="detail-preview-tiles__visual">
                        <PreviewImage src={image} />
                        {variant === 'media' && index === 0 && (
                            <span className="detail-preview-tiles__play" aria-hidden="true">▶</span>
                        )}
                        {rating && <span className="detail-preview-tiles__score">★ {rating}</span>}
                    </div>
                    <strong>{title}</strong>
                    {caption && <span className="detail-preview-tiles__caption">{caption}</span>}
                </li>
            ))}
        </ul>
    );
}
