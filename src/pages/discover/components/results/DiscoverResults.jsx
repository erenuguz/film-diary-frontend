import {useState} from 'react';
import {useDiscoverContents} from '../../hooks/useDiscoverContents';
import discoverData from '../../data/discoverData';
import ResultsSummary from './components/ResultsSummary';
import DiscoverSort from './components/DiscoverSort';
import SeriesList from './components/SeriesList';
import MovieGrid from './components/MovieGrid';
import DiscoverPagination from './components/DiscoverPagination';
import DiscoverEmptyState from './components/DiscoverEmptyState';
import './DiscoverResults.css';

export default function DiscoverResults({
    category,
    query,
    genreIds,
    onClear,
    yearFrom,
    yearTo,
    sort,
    onSortChange,
}) {
    const [page, setPage] = useState(1);
    const {items, totalPages, totalResults, loading, error} =
        useDiscoverContents(
            category,
            page,
            query,
            genreIds,
            yearFrom,
            yearTo,
            sort
        );
    const source = discoverData[category];
    return (
        <div className="discover-results" aria-busy={loading}>
            <div className="discover-results__toolbar">
                <ResultsSummary
                    count={totalResults}
                    contentLabel={source.contentLabel}
                    loading={loading}
                    error={error}
                />
                <DiscoverSort
                    value={sort}
                    onChange={onSortChange}
                    disabled={Boolean(query.trim())}
                />
            </div>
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
                    İçerikler getirilemedi. Lütfen tekrar dene.
                </p>
            )}
            {!loading &&
                !error &&
                (items.length === 0 ? (
                    <DiscoverEmptyState
                        onClear={onClear}
                        canClear={
                            Boolean(query.trim()) ||
                            genreIds.length > 0 ||
                            yearFrom !== '' ||
                            yearTo !== ''
                        }
                    />
                ) : category === 'movie' ? (
                    <MovieGrid movies={items} />
                ) : (
                    <SeriesList series={items} />
                ))}
            {!error && (page > 1 || totalPages > 1) && (
                <DiscoverPagination
                    page={page}
                    totalPages={totalPages}
                    loading={loading}
                    onPageChange={setPage}
                />
            )}
        </div>
    );
}
