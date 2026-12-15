import PreviewImage from '@/pages/content/components/preview-image/PreviewImage';
import './PreviewTiles.css';

export default function PreviewTiles({items}) {
    return (
        <ul className="detail-preview-tiles">
            {items.map(({title, caption, image, rating}) => (
                <li key={title}>
                    <div className="detail-preview-tiles__visual">
                        <PreviewImage src={image} />
                        {rating && <span className="detail-preview-tiles__score">★ {rating}</span>}
                    </div>
                    <strong>{title}</strong>
                    {caption && <span className="detail-preview-tiles__caption">{caption}</span>}
                </li>
            ))}
        </ul>
    );
}
