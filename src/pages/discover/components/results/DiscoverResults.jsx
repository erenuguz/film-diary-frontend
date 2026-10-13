import './DiscoverResults.css';
import ResultsSummary from './components/ResultsSummary';
import discoverMockData from '../../data/discoverMockData';
import SeriesList from './components/SeriesList';
import MovieGrid from './components/MovieGrid';
import LoadMoreButton from './components/LoadMoreButton';
import DiscoverEmptyState from './components/DiscoverEmptyState';

export default function DiscoverResults({category}) {
    const isMovie = category === 'movie';

    const contents = isMovie
        ? discoverMockData.movies
        : discoverMockData.series;
    return (
        <div className="discover-results">
            <ResultsSummary
                title={isMovie ? 'Filmler' : 'Diziler'}
                count={contents.length}
                contentLabel={isMovie ? 'film' : 'dizi'}
            />
            {contents.length === 0 ? (
                <DiscoverEmptyState />
            ) : (
                <>
                    {isMovie ? (
                        <MovieGrid movies={contents} />
                    ) : (
                        <SeriesList series={contents} />
                    )}

                    <LoadMoreButton />
                </>
            )}
        </div>
    );
}
