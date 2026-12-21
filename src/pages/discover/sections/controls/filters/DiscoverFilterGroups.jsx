import DurationFilter from './components/filter-options/DurationFilter';
import FilterPopover from './components/filter-popover/FilterPopover';
import GenreFilter from './components/filter-options/GenreFilter';
import HideWatchedFilter from './components/hide-watched-filter/HideWatchedFilter';
import LanguageFilter from './components/filter-options/LanguageFilter';
import PlatformFilter from './components/filter-options/PlatformFilter';
import RatingFilter from './components/filter-options/RatingFilter';
import YearFilter from './components/filter-options/YearFilter';

export default function DiscoverFilterGroups({filters, openFilter, onToggle, onClose}) {
    const {params} = filters;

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
        <>
            {groups.map(([label, content]) => (
                <FilterPopover
                    key={label}
                    label={label}
                    size={filterSizes[label] ?? 'compact'}
                    open={openFilter === label}
                    onToggle={() => onToggle(label)}
                    onClose={onClose}
                >
                    {content}
                </FilterPopover>
            ))}
            <HideWatchedFilter />
        </>
    );
}
