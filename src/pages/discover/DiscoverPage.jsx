import ActiveFilters from './components/active-filters/ActiveFilters';
import DiscoverHeading from './components/heading/DiscoverHeading';
import DiscoverResults from './components/results/DiscoverResults';
import DiscoverSidebar from './components/sidebar/DiscoverSidebar';
import {useDiscoverFilters} from './hooks/useDiscoverFilters';
import './DiscoverPage.css';

export default function DiscoverPage() {
    const filters = useDiscoverFilters();
    const {params} = filters;

    return (
        <section className="discover" aria-labelledby="discover-title">
            <div className="discover__inner">
                <div className="discover__header">
                    <DiscoverHeading
                        query={params.query}
                        onQueryChange={filters.changeQuery}
                        category={params.category}
                        onCategoryChange={filters.changeCategory}
                    />
                    <ActiveFilters
                        filters={filters.selectedGenres}
                        yearLabel={filters.yearLabel}
                        ratingLabel={filters.ratingLabel}
                        onRemove={filters.removeGenre}
                        onYearRemove={filters.clearYears}
                        onRatingRemove={filters.clearRatings}
                        onClear={filters.clearFilters}
                    />
                </div>
                <div className="discover__layout">
                    <DiscoverSidebar
                        category={params.category}
                        selectedGenreIds={params.genreIds}
                        onGenreToggle={filters.toggleGenre}
                        onClear={filters.clearFilters}
                        canClear={filters.canClear}
                        yearFrom={params.yearFrom}
                        yearTo={params.yearTo}
                        onYearChange={filters.changeYear}
                        yearError={filters.yearError}
                        minRating={params.minRating}
                        maxRating={params.maxRating}
                        onRatingChange={filters.changeRating}
                        ratingError={filters.ratingError}
                    />
                    <DiscoverResults
                        filters={params}
                        validationError={filters.yearError || filters.ratingError}
                        canClear={filters.canClear}
                        onClear={filters.clearFilters}
                        onSortChange={filters.changeSort}
                        onPageChange={filters.changePage}
                    />
                </div>
            </div>
        </section>
    );
}
