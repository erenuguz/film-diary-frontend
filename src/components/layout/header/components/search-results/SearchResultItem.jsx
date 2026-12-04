import './SearchResultItem.css';

export default function SearchResultItem({item}) {
    return (
        <div className="search-result-item">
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
        </div>
    );
}
