import SmallCard from '@/components/ui/cards/small-card/SmallCard';
import './PreviewTiles.css';

export default function PreviewTiles({items, contentType}) {
    const route = contentType === 'series' ? 'series' : 'movies';

    return (
        <ul className="detail-preview-tiles">
            {items.map(({id, title, premiereDate, backdropUrl, posterUrl, rating}) => (
                <li key={id}>
                    <SmallCard
                        href={`/${route}/${id}`}
                        title={title}
                        image={backdropUrl || posterUrl}
                        year={premiereDate?.slice(0, 4)}
                        rating={rating}
                    />
                </li>
            ))}
        </ul>
    );
}
