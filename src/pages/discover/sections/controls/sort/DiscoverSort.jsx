import {useCallback, useRef, useState} from 'react';
import FilterGroup from '../filters/components/filter-group/FilterGroup';
import FilterPopover from '../filters/components/filter-popover/FilterPopover';
import '../filters/components/choice-filter/ChoiceFilter.css';
import './DiscoverSort.css';

const sortGroups = [
    {title: 'Yıl', options: [
        {value: 'newest', label: 'Önce en yeni'},
        {value: 'oldest', label: 'Önce en eski'},
    ]},
    {title: 'Puan', options: [
        {value: 'rating', label: 'Önce en yüksek'},
        {value: 'rating-asc', label: 'Önce en düşük'},
    ]},
    {title: 'Süre', note: 'Süreye göre sıralama sağlanmıyor.', options: [
        {value: 'runtime-asc', label: 'Önce en kısa', unavailable: true},
        {value: 'runtime-desc', label: 'Önce en uzun', unavailable: true},
    ]},
    {title: 'Popülerlik', note: 'Ay ve yıl için trend verisi sağlanmıyor.', options: [
        {value: 'popular', label: 'Tüm zamanlar'},
        {value: 'popular-week', label: 'Haftanın'},
        {value: 'popular-month', label: 'Ayın', unavailable: true},
        {value: 'popular-year', label: 'Yılın', unavailable: true},
    ]},
];

const options = sortGroups.flatMap((group) => group.options);

export default function DiscoverSort({value, onChange, disabled, weeklyAvailable}) {
    const [open, setOpen] = useState(false);
    const triggerRef = useRef(null);
    const close = useCallback(() => setOpen(false), []);
    const selected = options.find((option) => option.value === value);
    const label = disabled ? 'Arama eşleşmesi' : selected?.label;

    function selectOption(nextValue) {
        onChange(nextValue);
        close();
        triggerRef.current?.focus();
    }

    return (
        <div className="discover-sort">
            <FilterPopover
                label={<span className="discover-sort__label">Sırala · {label}</span>}
                size="wide"
                open={open && !disabled}
                disabled={disabled}
                triggerRef={triggerRef}
                onToggle={() => setOpen((current) => !current)}
                onClose={close}
            >
                <div className="discover-sort__groups">
                    {sortGroups.map(({title, note, options: groupOptions}) => (
                        <FilterGroup key={title} title={title}>
                            <div className="discover-choice-options discover-choice-options--two-columns">
                                {groupOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        disabled={option.unavailable || (option.value === 'popular-week' && !weeklyAvailable)}
                                        aria-pressed={value === option.value}
                                        onClick={() => selectOption(option.value)}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                            {note && <p className="discover-sort__note">{note}</p>}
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
