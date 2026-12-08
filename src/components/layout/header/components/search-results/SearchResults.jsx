import SearchResultGroup from './SearchResultGroup';
import './SearchResults.css';

export default function SearchResults({
    movies,
    series,
    loading,
    error,
    warnings = [],
    onSelect,
}) {
    const hasResults = movies.length > 0 || series.length > 0;

    return (
        <div className="header-search__dropdown">
            {loading && <p role="status">Aranıyor...</p>}

            {error && (
                <p role="alert">Arama yapılamadı. Tekrar deneyebilirsin.</p>
            )}

            {!loading && !error && warnings.map((warning) => (
                <p key={warning} role="status">{warning}</p>
            ))}

            {!loading && !error && !hasResults && warnings.length === 0 && (
                <p role="status">Sonuç bulunamadı.</p>
            )}

            {!loading && !error && hasResults && (
                <>
                    <SearchResultGroup
                        title="Filmler"
                        items={movies}
                        contentType="movie"
                        onSelect={onSelect}
                    />

                    <SearchResultGroup
                        title="Diziler"
                        items={series}
                        contentType="series"
                        onSelect={onSelect}
                    />
                </>
            )}
        </div>
    );
}
