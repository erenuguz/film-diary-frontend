import {useCallback, useRef, useState} from 'react';
import FilterGroup from '../shared/filter-group/FilterGroup';
import FilterPopover from '../shared/filter-popover/FilterPopover';
import '../shared/choice-filter/ChoiceFilter.css';
import sortGroups from '../../../data/discoverSortData';
import './DiscoverSort.css';

export default function DiscoverSort({value, onChange, disabled, weeklyAvailable}) {
    const [open, setOpen] = useState(false);
    const triggerRef = useRef(null);
    const close = useCallback(() => setOpen(false), []);
    const selectedGroup = sortGroups.find((group) =>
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
                    {sortGroups.map(({title, options: groupOptions}) => (
                        <FilterGroup key={title} title={title}>
                            <div className="discover-choice-options discover-choice-options--two-columns">
                                {groupOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        disabled={option.value === 'popular-week' && !weeklyAvailable}
                                        aria-pressed={value === option.value}
                                        onClick={() => selectOption(option.value)}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                            {title === 'Popülerlik' && !weeklyAvailable && (
                                <p className="discover-sort__note">Haftalık trendler filtreler kapalıyken gösterilir.</p>
                            )}
                        </FilterGroup>
                    ))}
                </div>
            </FilterPopover>
        </div>
    );
}
