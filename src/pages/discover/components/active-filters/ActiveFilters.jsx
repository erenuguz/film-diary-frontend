import FilterChip from '@/components/ui/filter-chip/FilterChip';
import './ActiveFilters.css';

export default function ActiveFilters({
    filters,
    onRemove,
    onClear,
    yearLabel,
    onYearRemove,
    ratingLabel,
    onRatingRemove,
}) {
    if (filters.length === 0 && !yearLabel && !ratingLabel) return null;

    return (
        <div
            className="discover-active-filters"
            role="group"
            aria-label="Seçili filtreler"
        >
            <span className="discover-active-filters__label">
                Seçili filtreler
            </span>

            {filters.map((filter) => (
                <FilterChip
                    key={filter.id}
                    label={filter.name}
                    onRemove={() => onRemove(filter.id)}
                />
            ))}

            {yearLabel && (
                <FilterChip label={yearLabel} onRemove={onYearRemove} />
            )}

            {ratingLabel && (
                <FilterChip label={ratingLabel} onRemove={onRatingRemove} />
            )}

            <button
                type="button"
                className="discover-active-filters__clear"
                onClick={onClear}
            >
                Temizle
            </button>
        </div>
    );
}
