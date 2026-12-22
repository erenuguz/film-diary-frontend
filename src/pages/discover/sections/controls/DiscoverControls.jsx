import ActiveFilters from './active-filters/ActiveFilters';
import DiscoverFilterBar from './filters/DiscoverFilterBar';
import DiscoverSort from './discover-sort/DiscoverSort';
import DiscoverViewToggle from './discover-view-toggle/DiscoverViewToggle';
import './DiscoverControls.css';

export default function DiscoverControls({filters, searching, view, onViewChange}) {
    return (
        <>
            <div className="discover__toolbar">
                <DiscoverFilterBar filters={filters} />
                <div className="discover__view-controls">
                    <DiscoverSort
                        value={filters.params.sort}
                        onChange={filters.changeSort}
                        disabled={searching}
                        weeklyAvailable={!filters.canClear}
                    />
                    <DiscoverViewToggle value={view} onChange={onViewChange} />
                </div>
            </div>
            {searching && (
                <p className="discover__search-note">Arama sırasında filtreler duraklatıldı.</p>
            )}
            {filters.canClear && (
                <ActiveFilters filters={filters.activeFilters} onClear={filters.clearFilters} />
            )}
        </>
    );
}
