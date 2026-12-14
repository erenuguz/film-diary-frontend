import RangeFilter from './RangeFilter';
import {yearLimits} from '../../../data/discoverOptions';

export default function YearFilter({yearFrom, yearTo, onYearChange}) {
    return <RangeFilter title="Yapım yılı" min={yearLimits.min} max={yearLimits.max} from={yearFrom} to={yearTo} onChange={onYearChange} />;
}
