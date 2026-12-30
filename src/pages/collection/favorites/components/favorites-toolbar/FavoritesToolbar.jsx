import Input from '@/components/ui/input/Input';
import ViewToggle from '@/components/ui/view-toggle/ViewToggle';
import CatalogSort from '@/components/ui/catalog-filters/catalog-sort/CatalogSort';
import {favoriteMediaTypes, favoriteSortGroups} from '../../data/favoriteControls';
import FavoriteGenreFilter from './components/favorite-genre-filter/FavoriteGenreFilter';
import './FavoritesToolbar.css';

export default function FavoritesToolbar({counts, genres, genresLoading, filters, onChange, onGenreToggle, view, onViewChange}) {
    return (
        <div className="favorites-toolbar">
            <div className="favorites-toolbar__types" role="group" aria-label="İçerik türü">
                {favoriteMediaTypes.map(({value, label}) => (
                    <button
                        key={value}
                        type="button"
                        aria-pressed={filters.mediaType === value}
                        onClick={() => onChange('mediaType', value)}
                    >
                        {label} <span>{counts[value]}</span>
                    </button>
                ))}
            </div>

            <label className="favorites-toolbar__search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                    <circle cx="10.5" cy="10.5" r="5.5" />
                    <path d="m15 15 4 4" strokeLinecap="round" />
                </svg>
                <Input
                    type="search"
                    aria-label="Favorilerinde ara"
                    placeholder="Favorilerinde ara…"
                    value={filters.query}
                    onChange={(event) => onChange('query', event.target.value)}
                />
            </label>

            <FavoriteGenreFilter
                genres={genres}
                loading={genresLoading}
                selectedGenres={filters.genres}
                onToggle={onGenreToggle}
            />

            <span className="favorites-toolbar__select-wrap">
                <select
                    className="favorites-toolbar__select"
                    aria-label="İzleme durumu"
                    title="İzleme durumu henüz kullanılmıyor"
                    disabled
                >
                    <option>İzleme durumu</option>
                </select>
            </span>

            <div className="favorites-toolbar__sort">
                <CatalogSort
                    value={filters.sort}
                    onChange={(value) => onChange('sort', value)}
                    groups={favoriteSortGroups}
                />
            </div>

            <ViewToggle value={view} onChange={onViewChange} />
        </div>
    );
}
