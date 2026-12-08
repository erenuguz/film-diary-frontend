import FiltersHeader from './components/FiltersHeader';
import GenreFilter from './components/GenreFilter';
import HideWatchedFilter from './components/HideWatchedFilter';
import RatingFilter from './components/RatingFilter';
import YearFilter from './components/YearFilter';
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
    minRating,
    maxRating,
    onRatingChange,
    ratingError,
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
            <RatingFilter
                minRating={minRating}
                maxRating={maxRating}
                onRatingChange={onRatingChange}
                error={ratingError}
            />
            <HideWatchedFilter />
        </aside>
    );
}
