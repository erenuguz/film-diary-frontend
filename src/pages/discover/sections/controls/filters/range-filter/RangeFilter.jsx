import {useId} from 'react';
import Input from '@/components/ui/input/Input';
import FilterGroup from '@/components/ui/catalog-filters/filter-group/FilterGroup';
import './RangeFilter.css';

export default function RangeFilter({title, min, max, step = 1, from, to, onChange, format = String}) {
    const id = useId();
    const lower = from === '' ? min : Number(from);
    const upper = to === '' ? max : Number(to);
    const percent = (value) => `${(value - min) / (max - min) * 100}%`;

    return (
        <FilterGroup title={title}>
            <div className="discover-range__manual">
                <label>En az<Input type="number" min={min} max={max} step={step} value={from} placeholder={String(min)} onChange={event=>onChange('from',event.target.value)}/></label>
                <label>En çok<Input type="number" min={min} max={max} step={step} value={to} placeholder={String(max)} onChange={event=>onChange('to',event.target.value)}/></label>
            </div>
            <div className="discover-range__row">
                <span className="discover-range__value" aria-hidden="true">{format(lower)}</span>
                <div className="discover-range" style={{'--range-start': percent(lower), '--range-end': percent(upper), '--range-lower-layer': lower > (min + max) / 2 ? 3 : 1}}>
                    <div className="discover-range__track" />
                    <input className="discover-range__lower" id={`${id}-from`} type="range" min={min} max={max} step={step} value={lower} aria-label={`${title} alt sınır`} aria-valuetext={format(lower)} onChange={(event) => onChange('from', String(Math.min(Number(event.target.value), upper)))} />
                    <input className="discover-range__upper" id={`${id}-to`} type="range" min={min} max={max} step={step} value={upper} aria-label={`${title} üst sınır`} aria-valuetext={format(upper)} onChange={(event) => onChange('to', String(Math.max(Number(event.target.value), lower)))} />
                </div>
                <span className="discover-range__value" aria-hidden="true">{format(upper)}</span>
            </div>
        </FilterGroup>
    );
}
