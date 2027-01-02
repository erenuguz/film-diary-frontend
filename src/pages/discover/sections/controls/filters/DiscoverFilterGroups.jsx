import DurationFilter from './options/DurationFilter';
import FilterPopover from '@/components/ui/catalog-filters/filter-popover/FilterPopover';
import GenreFilter from './options/genre-filter/GenreFilter';
import HideWatchedFilter from './options/hide-watched-filter/HideWatchedFilter';
import LanguageFilter from './options/LanguageFilter';
import PlatformFilter from './options/platform-filter/PlatformFilter';
import RatingFilter from './options/RatingFilter';
import YearFilter from './options/YearFilter';

export default function DiscoverFilterGroups({filters, openFilter, onToggle, onClose, searching, watchedStatus}) {
    const {params} = filters;

    const filterSizes = {
        Tür: 'wide',
        'Yapım yılı': 'range',
        Puan: 'range',
        Dil: 'wide',
    };

    const activeCounts = {'Tür':params.genreIds.length,'Yapım yılı':Number(Boolean(params.yearFrom||params.yearTo)),'Puan':Number(Boolean(params.minRating||params.maxRating)),'Süre':Number(params.duration!=='all'),'Bölüm süresi':Number(params.duration!=='all'),'Dil':Number(Boolean(params.originalLanguage)),'Platform':params.providerIds.length};
    const groups = [
        [
            'Tür',
            <GenreFilter
                key={params.category}
                options={filters.genreOptions}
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
                    label={label+(activeCounts[label]>0?' ('+activeCounts[label]+')':'')}
                    active={activeCounts[label]>0}
                    size={filterSizes[label] ?? 'compact'}
                    disabled={searching}
                    open={!searching && openFilter === label}
                    onToggle={() => onToggle(label)}
                    onClose={onClose}
                >
                    {content}
                </FilterPopover>
            ))}
            <HideWatchedFilter
                checked={filters.hideWatched}
                onChange={filters.changeHideWatched}
                watchedStatus={watchedStatus}
            />
        </>
    );
}
