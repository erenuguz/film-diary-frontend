import Skeleton from '@/components/ui/skeleton/Skeleton';
import ErrorState from '@/components/ui/error-state/ErrorState';
import DiscoverEmptyState from './components/discover-empty-state/DiscoverEmptyState';
import DiscoverPagination from './components/discover-pagination/DiscoverPagination';
import DiscoverCardGrid from './components/DiscoverCardGrid';
import './DiscoverResults.css';

export default function DiscoverResults({
    filters,
    contents,
    view,
    validationError,
    canClear,
    onClear,
    onPageChange,
    hideWatched,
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
                <Skeleton variant={view === "list" ? "landscape" : "poster"} count={6}/>
            )}
            {error && (
                <ErrorState onRetry={retry}/>
            )}
            {!loading && !hasError && (
                items.length === 0 ? (
                    <DiscoverEmptyState onClear={onClear} canClear={canClear}
                        watchedPage={hideWatched && contents.totalResults > 0} hasNextPage={filters.page < totalPages} />
                ) : (
                    <DiscoverCardGrid items={items} contentType={filters.category} view={view} />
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
