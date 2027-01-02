import ActiveFilters from './active-filters/ActiveFilters';
import DiscoverFilterBar from './filters/DiscoverFilterBar';
import DiscoverSort from './discover-sort/DiscoverSort';
import ViewToggle from '@/components/ui/view-toggle/ViewToggle';
import './DiscoverControls.css';

export default function DiscoverControls({filters, searching, watchedStatus, view, onViewChange}) {
    return (
        <>
            <div className="discover__toolbar">
                <DiscoverFilterBar filters={filters} searching={searching} watchedStatus={watchedStatus} />
                <div className="discover__view-controls">
                    <DiscoverSort
                        value={filters.params.sort}
                        onChange={filters.changeSort}
                        disabled={searching}
                        weeklyAvailable={filters.weeklyAvailable}
                    />
                    <ViewToggle value={view} onChange={onViewChange} />
                </div>
            </div>
            {searching && (
                <p className="discover__search-note">Arama sırasında katalog filtreleri duraklatılır. Aramayı temizleyince önceki seçimlerin tekrar uygulanır.</p>
            )}
            {filters.sortAdjusted && !searching && <p className="discover__search-note">Bu filtrelerle tüm zamanların popülerlik sıralaması kullanılıyor.</p>}
            {filters.canClear && (
                <ActiveFilters filters={filters.activeFilters} onClear={filters.clearFilters} />
            )}
        </>
    );
}
