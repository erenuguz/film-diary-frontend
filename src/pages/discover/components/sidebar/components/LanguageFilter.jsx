import {useId, useState} from 'react';
import FilterGroup from './FilterGroup';
import FilterExpandButton from './FilterExpandButton';
import {
    languageOptions,
    otherLanguageOptions,
} from '../../../data/discoverOptions';
import './ChoiceFilter.css';
import './LanguageFilter.css';

export default function LanguageFilter({value, onChange}) {
    const [expanded, setExpanded] = useState(false);
    const listId = useId();

    function selectLanguage(language) {
        onChange(value === language ? '' : language);
    }

    function renderOption(option) {
        return (
            <button
                key={option.value}
                type="button"
                aria-pressed={value === option.value}
                onClick={() => selectLanguage(option.value)}
            >
                {option.label}
            </button>
        );
    }

    return (
        <FilterGroup title="Özgün dil">
            <div className="discover-choice-options">
                {languageOptions.map(renderOption)}
            </div>

            <FilterExpandButton
                expanded={expanded}
                controls={listId}
                onToggle={() => setExpanded((current) => !current)}
            />

            {expanded && (
                <div
                    id={listId}
                    className="discover-choice-options discover-language-options"
                    role="group"
                    aria-label="Diğer özgün diller"
                >
                    {otherLanguageOptions.map(renderOption)}
                </div>
            )}
        </FilterGroup>
    );
}