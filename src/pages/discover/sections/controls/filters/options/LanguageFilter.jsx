import {
    languageOptions,
    otherLanguageOptions,
} from '@/pages/discover/data/discoverOptions';
import '@/components/ui/catalog-filters/choice-options/ChoiceFilter.css';

const languages = [...languageOptions, ...otherLanguageOptions];

export default function LanguageFilter({value, onChange}) {
    return (
        <div
            className="discover-choice-options discover-choice-options--two-columns"
            role="group"
            aria-label="Dil seçenekleri"
        >
            {languages.map(({value: language, label}) => (
                <button
                    key={language}
                    type="button"
                    aria-pressed={value === language}
                    onClick={() => onChange(value === language ? '' : language)}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
