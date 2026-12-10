import {useState} from 'react';
import SidebarToggle from './components/SidebarToggle';
import DurationFilter from './components/DurationFilter';
import LanguageFilter from './components/LanguageFilter';
import PlatformFilter from './components/PlatformFilter';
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
    duration,
    onDurationChange,
    originalLanguage,
    onLanguageChange,
    providerIds,
    onProviderToggle,
}) {
    const [expanded, setExpanded] = useState(false);

    return (
        <aside className="discover-sidebar" aria-label="İçerik filtreleri">
            <FiltersHeader onClear={onClear} canClear={canClear} />
            <SidebarToggle
                expanded={expanded}
                onToggle={() => setExpanded((value) => !value)}
            />
            <div className="discover-sidebar__body" data-expanded={expanded}>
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
                <DurationFilter
                    value={duration}
                    onChange={onDurationChange}
                    category={category}
                />
                <LanguageFilter
                    value={originalLanguage}
                    onChange={onLanguageChange}
                />
                <PlatformFilter
                    selectedIds={providerIds}
                    onToggle={onProviderToggle}
                />
                <HideWatchedFilter />
            </div>
        </aside>
    );
}
