import FiltersHeader from './components/FiltersHeader';
import GenreFilter from './components/GenreFilter';
import YearFilter from './components/YearFilter';
import RatingFilter from './components/RatingFilter';
import HideWatchedFilter from './components/HideWatchedFilter';
import './DiscoverSidebar.css';

export default function DiscoverSidebar({
    onClear,
    canClear,
    category,
    selectedGenreIds,
    onGenreToggle,
    yearFrom,
    yearTo,
    onYearChange,
    yearError,
}) {
    return (
        <aside className="discover-sidebar" aria-label="İçerik filtreleri">
            <FiltersHeader onClear={onClear} canClear={canClear} />
            <GenreFilter
                key={category}
                category={category}
                selectedGenreIds={selectedGenreIds}
                onGenreToggle={onGenreToggle}
            />
            <YearFilter
                yearFrom={yearFrom}
                yearTo={yearTo}
                onYearChange={onYearChange}
                error={yearError}
            />
            <RatingFilter />
            <HideWatchedFilter />
        </aside>
    );
}
