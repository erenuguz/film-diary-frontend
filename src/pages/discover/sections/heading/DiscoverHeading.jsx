import DiscoverSearch from './components/discover-search/DiscoverSearch';
import DiscoverTabs from './components/discover-tabs/DiscoverTabs';
import './DiscoverHeading.css';

export default function DiscoverHeading({
    query,
    onQueryChange,
    category,
    onCategoryChange,
    children,
}) {
    return (
        <div className="discover-heading">
            <DiscoverTabs category={category} onCategoryChange={onCategoryChange} />
            <div className="discover-heading__tools">
                <DiscoverSearch value={query} onChange={onQueryChange} />
                {children}
            </div>
        </div>
    );
}
