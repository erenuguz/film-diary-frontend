import {useState} from 'react';
import './DiscoverResults.css';

import {useDiscoverContents} from '../../hooks/useDiscoverContents';
import discoverData from '../../data/discoverData';

import ResultsSummary from './components/ResultsSummary';
import SeriesList from './components/SeriesList';
import MovieGrid from './components/MovieGrid';
import DiscoverPagination from './components/DiscoverPagination';
import DiscoverEmptyState from './components/DiscoverEmptyState';

export default function DiscoverResults({category, query}) {
    const [page, setPage] = useState(1);

    const {items, totalPages, loading, error} = useDiscoverContents(
        category,
        page,
        query
    );

    const source = discoverData[category];
    const isMovie = category === 'movie';

    return (
        <div className="discover-results" aria-busy={loading}>
            {!loading && !error && <ResultsSummary title={source.title} />}

            {loading && <p role="status">İçerikler yükleniyor...</p>}

            {error && <p role="alert">İçerikler getirilemedi. {error}</p>}

            {!loading &&
                !error &&
                (items.length === 0 ? (
                    <DiscoverEmptyState />
                ) : isMovie ? (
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
