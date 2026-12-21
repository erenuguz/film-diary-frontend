import FilterGroup from '../filter-group/FilterGroup';
import './ChoiceFilter.css';

export default function ChoiceFilter({title, value, options, onChange, children}) {
    return (
        <FilterGroup title={title}>
            <div className="discover-choice-options">
                {options.map((option) => <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)}>{option.label}</button>)}
                {children}
            </div>
        </FilterGroup>
    );
}
