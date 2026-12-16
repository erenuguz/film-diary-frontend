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
    contentLabel,
    loading,
    error,
}) {
    return (
        <div className="discover-heading">
            <DiscoverTabs category={category} onCategoryChange={onCategoryChange} />
            <div className="discover-heading__tools">
                <DiscoverSearch value={query} onChange={onQueryChange} />
                <ResultsSummary
                    count={totalResults}
                    contentLabel={contentLabel}
                    loading={loading}
                    error={error}
                />
            </div>
        </div>
    );
}
