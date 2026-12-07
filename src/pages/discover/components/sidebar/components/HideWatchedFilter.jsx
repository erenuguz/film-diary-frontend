import FilterGroup from './FilterGroup';

export default function HideWatchedFilter() {
    return (
        <FilterGroup title="İzleme durumu" disabled>
            <label className="discover-filter-option">
                <input type="checkbox" name="hide-watched" />
                <span>İzlediklerimi gizle</span>
            </label>
        </FilterGroup>
    );
}
