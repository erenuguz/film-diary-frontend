import {Link} from 'react-router';
import './SearchResultItem.css';

export default function SearchResultItem({item, contentType, onSelect}) {
    return (
        <Link
            to={`/${contentType === 'series' ? 'series' : 'movies'}/${item.id}`}
            className="search-result-item"
            onClick={onSelect}
        >
            {item.posterUrl && (
                <img
                    className="search-result-item__poster"
                    src={item.posterUrl}
                    alt=""
                />
            )}

            <div className="search-result-item__content">
                <span className="search-result-item__title">{item.title}</span>
            </div>
        </Link>
    );
}
