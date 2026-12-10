import FilterChip from '@/components/ui/filter-chip/FilterChip';
import './ActiveFilters.css';

export default function ActiveFilters({filters}) {
    return (
        <div className="discover-active-filters" role="group" aria-label="Seçili filtreler">
            {filters.length === 0 ? <span className="discover-active-filters__label">Tüm içerikler</span> : filters.map((filter) => <FilterChip key={filter.id} label={filter.label} onRemove={filter.onRemove} />)}
        </div>
    );
}
