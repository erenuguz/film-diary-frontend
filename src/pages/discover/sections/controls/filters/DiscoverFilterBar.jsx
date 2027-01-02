import {useCallback, useId, useState} from 'react';
import DiscoverFilterGroups from './DiscoverFilterGroups';
import './DiscoverFilterBar.css';

export default function DiscoverFilterBar({filters, searching, watchedStatus}) {
    const [expanded, setExpanded] = useState(false);
    const [openFilter, setOpenFilter] = useState(null);
    const controlsId = useId();
    const closeFilter = useCallback(() => setOpenFilter(null), []);

    function toggleFilters() {
        setExpanded((current) => !current);
        closeFilter();
    }

    function toggleFilter(label) {
        setOpenFilter((current) => current === label ? null : label);
    }

    return (
        <div
            className="discover-filter-bar"
            role="group"
            aria-label="İçerik filtreleri"
        >
            <button
                type="button"
                className="discover-filter-trigger discover-filter-bar__toggle"
                aria-expanded={expanded}
                aria-controls={controlsId}
                onClick={toggleFilters}
            >
                Filtreler
                <span
                    className="discover-filter-trigger__arrow"
                    aria-hidden="true"
                />
            </button>
            <div
                className="discover-filter-bar__groups"
                id={controlsId}
                data-expanded={expanded}
            >
                <DiscoverFilterGroups
                    filters={filters}
                    searching={searching}
                    watchedStatus={watchedStatus}
                    openFilter={openFilter}
                    onToggle={toggleFilter}
                    onClose={closeFilter}
                />
            </div>
        </div>
    );
}
