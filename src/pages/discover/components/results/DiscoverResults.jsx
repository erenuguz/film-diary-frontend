import {useState} from 'react';
import ActiveFilters from '../active-filters/ActiveFilters';
import DiscoverViewToggle from './components/DiscoverViewToggle';
import discoverData from '../../data/discoverData';
import {useDiscoverContents} from '../../hooks/useDiscoverContents';
import DiscoverEmptyState from './components/DiscoverEmptyState';
import DiscoverPagination from './components/DiscoverPagination';
import DiscoverSort from './components/DiscoverSort';
import MovieGrid from './components/MovieGrid';
import ResultsSummary from './components/ResultsSummary';
import SeriesList from './components/SeriesList';
import './DiscoverResults.css';

export default function DiscoverResults({
    filters,
    activeFilters,
    validationError,
    canClear,
    onClear,
    onSortChange,
    onPageChange,
}) {
    const [view, setView] = useState('grid');
    const {items, totalPages, totalResults, loading, error} =
        useDiscoverContents(filters, {enabled: !validationError});
    const source = discoverData[filters.category];
    const hasError = validationError || error;

    return (
        <div className="discover-results" aria-busy={loading}>
            <div className="discover-results__toolbar">
                <ActiveFilters filters={activeFilters} />
                <div className="discover-results__controls">
                    <DiscoverSort value={filters.sort} onChange={onSortChange} disabled={Boolean(filters.query.trim())} />
                    <DiscoverViewToggle value={view} onChange={setView} />
                </div>
            </div>
            <ResultsSummary count={totalResults} contentLabel={source.contentLabel} loading={loading} error={hasError} />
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
                <p
                    className="discover-results__status discover-results__status--error"
                    role="alert"
                >
                    İçerikler getirilemedi. {error}
                </p>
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
