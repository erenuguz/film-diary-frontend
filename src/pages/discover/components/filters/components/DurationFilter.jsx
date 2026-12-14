import ChoiceFilter from './ChoiceFilter';
import {durationOptions} from '../../../data/discoverOptions';

export default function DurationFilter({value, onChange, category}) {
    return (
        <ChoiceFilter
            title={category === 'series' ? 'Bölüm süresi' : 'Süre'}
            value={value}
            options={durationOptions}
            onChange={(nextValue) =>
                onChange(value === nextValue ? 'all' : nextValue)
            }
        />
    );
}
