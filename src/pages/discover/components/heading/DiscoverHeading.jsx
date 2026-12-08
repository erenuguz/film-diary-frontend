import DiscoverSearch from './components/DiscoverSearch';
import DiscoverTabs from '../tabs/DiscoverTabs';
import './DiscoverHeading.css';

export default function DiscoverHeading({
    query,
    onQueryChange,
    category,
    onCategoryChange,
}) {
    return (
        <div className="discover-heading">
            <div className="discover-heading__main">
                <h1 id="discover-title" className="discover-heading__title">
                    Keşfet
                </h1>

                <DiscoverTabs
                    category={category}
                    onCategoryChange={onCategoryChange}
                />
            </div>

            <div className="discover-heading__tools">
                <DiscoverSearch value={query} onChange={onQueryChange} />
            </div>
        </div>
    );
}
