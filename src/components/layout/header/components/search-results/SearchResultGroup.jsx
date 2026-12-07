import SearchResultItem from './SearchResultItem';
import './SearchResultGroup.css';

export default function SearchResultGroup({
    title,
    items,
    contentType,
    onSelect,
}) {
    if (items.length === 0) {
        return null;
    }

    return (
        <section className="search-result-group" aria-label={title}>
            <h2 className="search-result-group__title">{title}</h2>

            <ul className="search-result-group__list">
                {items.map((item) => (
                    <li key={item.id}>
                        <SearchResultItem
                            item={item}
                            contentType={contentType}
                            onSelect={onSelect}
                        />
                    </li>
                ))}
            </ul>
        </section>
    );
}
