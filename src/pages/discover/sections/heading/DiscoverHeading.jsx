import DiscoverSearch from './components/discover-search/DiscoverSearch';
import DiscoverTabs from './components/discover-tabs/DiscoverTabs';
import ResultsSummary from './components/results-summary/ResultsSummary';
import './DiscoverHeading.css';

export default function DiscoverHeading({
    query,
    onQueryChange,
    category,
    onCategoryChange,
    totalResults,
    countOnPage,
    contentLabel,
    loading,
    error,
}) {
    return (
        <div className="discover-heading">
            <div className="discover-heading__identity">
                <h1 id="discover-title" className="discover-heading__title">Keşfet</h1>
                <DiscoverTabs category={category} onCategoryChange={onCategoryChange} />
            </div>
            <div className="discover-heading__tools">
                <DiscoverSearch value={query} onChange={onQueryChange} />
                <ResultsSummary
                    count={totalResults}
                    onPage={countOnPage}
                    contentLabel={contentLabel}
                    loading={loading}
                    error={error}
                />
            </div>
        </div>
    );
}
