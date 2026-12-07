import './DiscoverSidebar.css';
import SearchFilter from './components/SearchFilter';
import CategoryFilter from './components/CategoryFilter';
import SortFilter from './components/SortFilter';
import YearFilter from './components/YearFilter';
import RatingFilter from './components/RatingFilter';
import GenreFilter from './components/GenreFilter';
import CountryFilter from './components/CountryFilter';

export default function DiscoverSidebar({
    category,
    onCategoryChange,
    query,
    onQueryChange,
}) {
    return (
        <aside
            className="discover-sidebar"
            aria-label="İçerik arama ve filtreleme"
        >
            <SearchFilter value={query} onChange={onQueryChange} />
            <CategoryFilter value={category} onChange={onCategoryChange} />
            <SortFilter />
            <YearFilter />
            <RatingFilter />
            <GenreFilter />
            <CountryFilter />
        </aside>
    );
}
