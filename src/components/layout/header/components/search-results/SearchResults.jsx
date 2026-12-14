import Button from '@/components/ui/button/Button';
import SearchResultGroup from './SearchResultGroup';
import './SearchResults.css';

export default function SearchResults({
    id,
    movies,
    series,
    loading,
    error,
    warnings = [],
    onSelect,
    onRetry,
}) {
    const hasResults = movies.length > 0 || series.length > 0;

    return (
        <div id={id} className="header-search__dropdown">
            {loading && <p role="status">Aranıyor...</p>}

            {error && (
                <div>
                    <p role="alert">Arama yapılamadı.</p>
                    <Button size="small" variant="secondary" onClick={onRetry}>Tekrar dene</Button>
                </div>
            )}

            {!error && warnings.map((warning) => (
                <p key={warning} role="status">{warning}</p>
            ))}

            {!loading && !error && !hasResults && warnings.length === 0 && (
                <p role="status">Sonuç bulunamadı.</p>
            )}

            {!error && hasResults && (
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
