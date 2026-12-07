import FiltersHeader from './components/FiltersHeader';
import GenreFilter from './components/GenreFilter';
import YearFilter from './components/YearFilter';
import RatingFilter from './components/RatingFilter';
import HideWatchedFilter from './components/HideWatchedFilter';
import './DiscoverSidebar.css';

export default function DiscoverSidebar({onClear, canClear}) {
    return (
        <aside className="discover-sidebar" aria-label="İçerik filtreleri">
            <FiltersHeader onClear={onClear} canClear={canClear} />
            <p className="discover-sidebar__note">Ek filtreler yakında.</p>
            <GenreFilter />
            <YearFilter />
            <RatingFilter />
            <HideWatchedFilter />
        </aside>
    );
}
