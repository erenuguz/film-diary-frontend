import Button from '@/components/ui/button/Button';
import FilterChip from '@/components/ui/filter-chip/FilterChip';
import './ActiveFilters.css';

export default function ActiveFilters({filters}) {
    if (filters.length === 0) return null;

    return (
        <div className="discover-active-filters">
            <span className="discover-active-filters__label">
                Aktif filtreler
            </span>

            {filters.map((filter) => (
                <FilterChip key={filter.id} label={filter.label} />
            ))}

            <Button variant="ghost" size="small">
                Filtreleri Temizle
            </Button>
        </div>
    );
}
