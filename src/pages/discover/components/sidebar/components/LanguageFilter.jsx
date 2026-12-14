import {languageOptions, otherLanguageOptions} from '../../../data/discoverOptions';
import './LanguageFilter.css';

export default function LanguageFilter({value, onChange}) {
    return (
        <label className="discover-language-filter">
            <span>Dil</span>
            <select value={value} onChange={(event) => onChange(event.target.value)}>
                <option value="">Dil seç</option>
                {[...languageOptions, ...otherLanguageOptions].map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </label>
    );
}
