import {useState} from 'react';
import DiscoverHeading from './components/heading/DiscoverHeading';
import DiscoverSidebar from './components/sidebar/DiscoverSidebar';
import DiscoverResults from './components/results/DiscoverResults';
import ActiveFilters from './components/active-filters/ActiveFilters';
import './DiscoverPage.css';
import {getYearRangeError} from './utils/getYearRangeError';
import {getRatingRangeError} from './utils/getRatingRangeError';

export default function DiscoverPage() {
    const [category, setCategory] = useState('movie');
    const [query, setQuery] = useState('');
    const [selectedGenres, setSelectedGenres] = useState([]);
    const [yearRange, setYearRange] = useState({
        from: '',
        to: '',
    });
    const yearError = getYearRangeError(yearRange.from, yearRange.to);
    const hasYearFilter = yearRange.from !== '' || yearRange.to !== '';
    const yearLabel =
        !hasYearFilter || yearError
            ? ''
            : yearRange.from && yearRange.to
              ? `${yearRange.from}–${yearRange.to}`
              : yearRange.from
                ? `${yearRange.from} ve sonrası`
                : `${yearRange.to} ve öncesi`;
    const selectedGenreIds = selectedGenres.map((genre) => genre.id);
    const [sort, setSort] = useState('popular');
    const [ratingRange, setRatingRange] = useState({
        from: '',
        to: '',
    });
    const ratingError = getRatingRangeError(ratingRange.from, ratingRange.to);
    const hasRatingFilter = ratingRange.from !== '' || ratingRange.to !== '';
    const ratingLabel =
        !hasRatingFilter || ratingError
            ? ''
            : `Puan: ${ratingRange.from || '0'}–${ratingRange.to || '10'}`;

    function handleRatingChange(field, value) {
        setQuery('');

        setRatingRange((current) => ({
            ...current,
            [field]: value,
        }));
    }

    function handleCategoryChange(nextCategory) {
        if (nextCategory === category) return;

        setCategory(nextCategory);
        setSelectedGenres([]);
    }

    function handleQueryChange(value) {
        setQuery(value);

        if (value.trim()) {
            setSelectedGenres([]);
            setYearRange({from: '', to: ''});
            setRatingRange({from: '', to: ''});
        }
    }

    function handleGenreToggle(genre) {
        setQuery('');

        setSelectedGenres((current) =>
            current.some((item) => item.id === genre.id)
                ? current.filter((item) => item.id !== genre.id)
                : [...current, genre].sort((a, b) => a.id - b.id)
        );
    }

    function removeGenre(genreId) {
        setSelectedGenres((current) =>
            current.filter((genre) => genre.id !== genreId)
        );
    }

    function clearFilters() {
        setQuery('');
        setSelectedGenres([]);
        setYearRange({from: '', to: ''});
        setRatingRange({from: '', to: ''});
    }

    function handleYearChange(field, value) {
        setQuery('');

        setYearRange((current) => ({
            ...current,
            [field]: value,
        }));
    }

    function clearYears() {
        setYearRange({from: '', to: ''});
    }

    const canClear =
        Boolean(query.trim()) ||
        selectedGenres.length > 0 ||
        hasYearFilter ||
        hasRatingFilter;

    return (
        <section className="discover" aria-labelledby="discover-title">
            <div className="discover__inner">
                <div className="discover__header">
                    <DiscoverHeading
                        query={query}
                        onQueryChange={handleQueryChange}
                        category={category}
                        onCategoryChange={handleCategoryChange}
                    />

                    <ActiveFilters
                        filters={selectedGenres}
                        yearLabel={yearLabel}
                        onRemove={removeGenre}
                        onYearRemove={clearYears}
                        onClear={clearFilters}
                    />
                </div>

                <div className="discover__layout">
                    <DiscoverSidebar
                        category={category}
                        selectedGenreIds={selectedGenreIds}
                        onGenreToggle={handleGenreToggle}
                        onClear={clearFilters}
                        canClear={canClear}
                        yearFrom={yearRange.from}
                        yearTo={yearRange.to}
                        onYearChange={handleYearChange}
                        yearError={yearError}
                        minRating={ratingRange.from}
                        maxRating={ratingRange.to}
                        onRatingChange={handleRatingChange}
                        ratingError={ratingError}
                    />

                    {!yearError && !ratingError && (
                        <DiscoverResults
                            key={JSON.stringify([
                                category,
                                query.trim(),
                                selectedGenreIds,
                                yearRange.from,
                                yearRange.to,
                                sort,
                                ratingRange.from,
                                ratingRange.to,
                            ])}
                            category={category}
                            query={query}
                            genreIds={selectedGenreIds}
                            yearFrom={yearRange.from}
                            yearTo={yearRange.to}
                            onClear={clearFilters}
                            sort={sort}
                            onSortChange={setSort}
                            minRating={ratingRange.from}
                            maxRating={ratingRange.to}
                        />
                    )}
                </div>
            </div>
        </section>
    );
}
