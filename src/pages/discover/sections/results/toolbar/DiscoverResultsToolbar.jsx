import DiscoverSort from './components/discover-sort/DiscoverSort';
import DiscoverViewToggle from './components/discover-view-toggle/DiscoverViewToggle';

export default function DiscoverResultsToolbar({sort, onSortChange, searching, view, onViewChange}) {
    return (
        <div className="discover__view-controls">
            <DiscoverSort value={sort} onChange={onSortChange} disabled={searching} />
            <DiscoverViewToggle value={view} onChange={onViewChange} />
        </div>
    );
}
