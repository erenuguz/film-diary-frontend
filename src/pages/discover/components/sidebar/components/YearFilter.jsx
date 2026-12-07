import FilterGroup from './FilterGroup';
import './YearFilter.css';

export default function YearFilter() {
    return (
        <FilterGroup title="Yapım yılı" disabled>
            <div className="discover-year__fields">
                <input
                    type="number"
                    name="year-from"
                    aria-label="Başlangıç yılı"
                    placeholder="Başlangıç"
                />
                <input
                    type="number"
                    name="year-to"
                    aria-label="Bitiş yılı"
                    placeholder="Bitiş"
                />
            </div>
        </FilterGroup>
    );
}
