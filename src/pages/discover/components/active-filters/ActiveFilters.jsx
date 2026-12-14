import FilterChip from '@/components/ui/filter-chip/FilterChip';
import './ActiveFilters.css';

export default function ActiveFilters({filters, onClear}) {
    return (
        <div className="discover-active-filters" role="group" aria-label="Seçili filtreler">
            {filters.map((filter) => (
                <FilterChip key={filter.id} label={filter.label} onRemove={filter.onRemove} />
            ))}
            <button
                className="discover-active-filters__clear"
                type="button"
                aria-label="Filtreleri temizle"
                onClick={onClear}
            >
                Temizle
            </button>
        </div>
    );
}
