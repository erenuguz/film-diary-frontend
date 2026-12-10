import ChoiceFilter from './ChoiceFilter';
import {languageOptions, otherLanguageOptions} from '../../../data/discoverOptions';

export default function LanguageFilter({value, onChange}) {
    const other = otherLanguageOptions.some((option) => option.value === value);
    return (
        <ChoiceFilter title="Özgün dil" value={value} options={languageOptions} onChange={onChange}>
            <select aria-label="Diğer özgün diller" value={other ? value : ''} data-active={other} onChange={(event) => onChange(event.target.value)}>
                <option value="" disabled>Diğer</option>
                {otherLanguageOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
            </select>
        </ChoiceFilter>
    );
}
