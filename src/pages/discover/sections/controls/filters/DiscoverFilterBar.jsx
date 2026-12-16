import {useCallback, useId, useState} from 'react';
import DurationFilter from './components/duration-filter/DurationFilter';
import FilterPopover from './components/filter-popover/FilterPopover';
import GenreFilter from './components/genre-filter/GenreFilter';
import HideWatchedFilter from './components/hide-watched-filter/HideWatchedFilter';
import LanguageFilter from './components/language-filter/LanguageFilter';
import PlatformFilter from './components/platform-filter/PlatformFilter';
import RatingFilter from './components/rating-filter/RatingFilter';
import YearFilter from './components/year-filter/YearFilter';
import './DiscoverFilterBar.css';

export default function DiscoverFilterBar({filters}) {
    const [expanded, setExpanded] = useState(false);
    const [openFilter, setOpenFilter] = useState(null);
    const controlsId = useId();
    const {params} = filters;
    const closeFilter = useCallback(() => setOpenFilter(null), []);

    function toggleFilters() {
        setExpanded(!expanded);
        closeFilter();
    }

    const filterSizes = {
        Tür: 'wide',
        'Yapım yılı': 'range',
        Puan: 'range',
        Dil: 'wide',
    };

    const groups = [
        [
            'Tür',
            <GenreFilter
                key={params.category}
                category={params.category}
                selectedGenreIds={params.genreIds}
                onGenreToggle={filters.toggleGenre}
            />,
        ],
        [
            'Yapım yılı',
            <YearFilter
                yearFrom={params.yearFrom}
                yearTo={params.yearTo}
                onYearChange={filters.changeYear}
            />,
        ],
        [
            'Puan',
            <RatingFilter
                minRating={params.minRating}
                maxRating={params.maxRating}
                onRatingChange={filters.changeRating}
            />,
        ],
        [
            params.category === 'series' ? 'Bölüm süresi' : 'Süre',
            <DurationFilter
                value={params.duration}
                onChange={filters.changeDuration}
                category={params.category}
            />,
        ],
        [
            'Dil',
            <LanguageFilter
                value={params.originalLanguage}
                onChange={filters.changeLanguage}
            />,
        ],
        [
            'Platform',
            <PlatformFilter
                selectedIds={params.providerIds}
                onToggle={filters.toggleProvider}
            />,
        ],
    ];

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
                {groups.map(([label, content]) => (
                    <FilterPopover
                        key={label}
                        label={label}
                        size={filterSizes[label] ?? 'compact'}
                        open={openFilter === label}
                        onToggle={() =>
                            setOpenFilter((current) =>
                                current === label ? null : label
                            )
                        }
                        onClose={closeFilter}
                    >
                        {content}
                    </FilterPopover>
                ))}
                <HideWatchedFilter />
            </div>
        </div>
    );
}
