import Button from '@/components/ui/button/Button';
import DiscoverEmptyState from './components/discover-empty-state/DiscoverEmptyState';
import DiscoverPagination from './components/discover-pagination/DiscoverPagination';
import MovieGrid from './components/movie-grid/MovieGrid';
import SeriesList from './components/series-list/SeriesList';
import './DiscoverResults.css';

export default function DiscoverResults({
    filters,
    contents,
    view,
    validationError,
    canClear,
    onClear,
    onPageChange,
}) {
    const {items, totalPages, loading, error, retry} = contents;
    const hasError = validationError || error;

    return (
        <div className="discover-results" aria-busy={loading}>
            {validationError && (
                <p className="discover-results__status" role="status">
                    Sonuçları görmek için filtre aralığını düzelt.
                </p>
            )}
            {loading && (
                <p className="discover-results__status" role="status">
                    İçerikler yükleniyor...
                </p>
            )}
            {error && (
                <div className="discover-results__status discover-results__status--error">
                    <p role="alert">İçerikler getirilemedi. {error}</p>
                    <Button size="small" variant="secondary" onClick={retry}>Tekrar dene</Button>
                </div>
            )}
            {!loading && !hasError && (
                items.length === 0 ? (
                    <DiscoverEmptyState onClear={onClear} canClear={canClear} />
                ) : filters.category === 'movie' ? (
                    <MovieGrid movies={items} view={view} />
                ) : (
                    <SeriesList series={items} view={view} />
                )
            )}
            {!hasError && (filters.page > 1 || totalPages > 1) && (
                <DiscoverPagination
                    page={filters.page}
                    totalPages={totalPages}
                    loading={loading}
                    onPageChange={onPageChange}
                />
            )}
        </div>
    );
}
