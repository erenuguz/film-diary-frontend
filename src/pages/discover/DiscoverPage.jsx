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
                        duration={params.duration}
                        onDurationChange={filters.changeDuration}
                        originalLanguage={params.originalLanguage}
                        onLanguageChange={filters.changeLanguage}
                        providerIds={params.providerIds}
                        onProviderToggle={filters.toggleProvider}
                    />
                    <DiscoverResults
                        filters={params}
                        activeFilters={filters.activeFilters}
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
