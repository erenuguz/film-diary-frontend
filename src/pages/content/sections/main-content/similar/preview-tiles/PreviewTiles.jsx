import {Link} from 'react-router';
import PreviewImage from '@/pages/content/components/preview-image/PreviewImage';
import './PreviewTiles.css';

const ratingFormat = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
});

export default function PreviewTiles({items, contentType}) {
    const route = contentType === 'series' ? 'series' : 'movies';

    return (
        <ul className="detail-preview-tiles">
            {items.map(({id, title, premiereDate, backdropUrl, posterUrl, rating}) => {
                const image = backdropUrl || posterUrl;

                return (
                    <li key={id}>
                        <Link className="detail-preview-tiles__link" to={`/${route}/${id}`}>
                            <div className="detail-preview-tiles__visual">
                                {image ? <PreviewImage src={image} /> : (
                                    <span className="detail-preview-image" aria-hidden="true" />
                                )}
                                {Number.isFinite(rating) && (
                                    <span className="detail-preview-tiles__score">★ {ratingFormat.format(rating)}</span>
                                )}
                            </div>
                            <strong>{title}</strong>
                            {premiereDate && (
                                <span className="detail-preview-tiles__caption">{premiereDate.slice(0, 4)}</span>
                            )}
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}
