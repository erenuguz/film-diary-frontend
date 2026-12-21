import RangeFilter from '../shared/range-filter/RangeFilter';
import {yearLimits} from '@/pages/discover/data/discoverOptions';

export default function YearFilter({yearFrom, yearTo, onYearChange}) {
    return <RangeFilter title="Yapım yılı" min={yearLimits.min} max={yearLimits.max} from={yearFrom} to={yearTo} onChange={onYearChange} />;
}
