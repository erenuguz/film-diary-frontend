import SearchResultItem from './SearchResultItem';
import './SearchResults.css';

export default function SearchResults({movies, loading, error}) {
    return (
        <div className="header-search__dropdown">
            {loading && <p role="status">Aranıyor...</p>}

            {error && (
                <p role="alert">
                    Arama yapılamadı. Tekrar deneyebilirsin.
                </p>
            )}

            {!loading && !error && movies.length === 0 && (
                <p role="status">Film bulunamadı.</p>
            )}

            {!loading && !error && movies.length > 0 && (
                <ul
                    className="header-search-results"
                    aria-label="Arama sonuçları"
                >
                    {movies.map(movie => (
                        <li key={movie.id}>
                            <SearchResultItem item={movie} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}