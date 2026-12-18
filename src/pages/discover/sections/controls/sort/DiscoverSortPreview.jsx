import {useCallback, useState} from 'react';
import FilterGroup from '../filters/components/filter-group/FilterGroup';
import FilterPopover from '../filters/components/filter-popover/FilterPopover';
import '../filters/components/choice-filter/ChoiceFilter.css';
import './DiscoverSortPreview.css';

const sortGroups = [
    {title: 'Yıl', options: ['Önce en yeni', 'Önce en eski']},
    {title: 'Puan', options: ['Önce en yüksek', 'Önce en düşük']},
    {title: 'Süre', options: ['Önce en kısa', 'Önce en uzun']},
    {title: 'Popülerlik', options: ['Tüm zamanlar', 'Haftanın', 'Ayın', 'Yılın']},
];

export default function DiscoverSortPreview() {
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);

    return (
        <div className="discover-sort-preview">
            <FilterPopover
                label="Sırala"
                size="wide"
                open={open}
                onToggle={() => setOpen((current) => !current)}
                onClose={close}
            >
                <div className="discover-sort-preview__groups">
                    {sortGroups.map(({title, options}) => (
                        <FilterGroup key={title} title={title} disabled>
                            <div className="discover-choice-options discover-choice-options--two-columns">
                                {options.map((option) => (
                                    <button key={option} type="button">
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </FilterGroup>
                    ))}
                </div>
            </FilterPopover>
        </div>
    );
}
