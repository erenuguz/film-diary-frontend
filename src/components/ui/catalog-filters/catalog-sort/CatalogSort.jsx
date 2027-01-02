import {useCallback, useRef, useState} from 'react';
import FilterGroup from '@/components/ui/catalog-filters/filter-group/FilterGroup';
import FilterPopover from '@/components/ui/catalog-filters/filter-popover/FilterPopover';
import '@/components/ui/catalog-filters/choice-options/ChoiceFilter.css';
import './CatalogSort.css';

export default function CatalogSort({value, onChange, disabled, groups}) {
    const [open, setOpen] = useState(false);
    const triggerRef = useRef(null);
    const close = useCallback(() => setOpen(false), []);
    const selectedGroup = groups.find((group) =>
        group.options.some((option) => option.value === value),
    );
    const label = disabled || !selectedGroup ? 'Sırala' : `Sırala · ${selectedGroup.title}`;

    function selectOption(nextValue) {
        onChange(nextValue);
        close();
        triggerRef.current?.focus();
    }

    return (
        <div className="discover-sort">
            <FilterPopover
                label={<span className="discover-sort__label">{label}</span>}
                size="wide"
                open={open && !disabled}
                disabled={disabled}
                triggerRef={triggerRef}
                onToggle={() => setOpen((current) => !current)}
                onClose={close}
            >
                <div className="discover-sort__groups">
                    {groups.map(({title, options: groupOptions, note}) => (
                        <FilterGroup key={title} title={title}>
                            <div className="discover-choice-options discover-choice-options--two-columns">
                                {groupOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        disabled={option.disabled}
                                        aria-pressed={value === option.value}
                                        onClick={() => selectOption(option.value)}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                            {note && <p className="discover-sort__note">{note}</p>}
                        </FilterGroup>
                    ))}
                </div>
            </FilterPopover>
        </div>
    );
}
