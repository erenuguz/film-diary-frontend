import SearchField from '@/components/ui/search-field/SearchField';
import ViewToggle from '@/components/ui/view-toggle/ViewToggle';
import {favoriteMediaTypes, favoriteSortOptions} from '../../data/favoriteControls';
import './FavoritesToolbar.css';

export default function FavoritesToolbar({counts, genres, filters, onChange, view, onViewChange}) {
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

            <SearchField
                className="favorites-toolbar__search"
                name="favorites-search"
                label="Favorilerinde ara"
                placeholder="Favorilerinde ara…"
                value={filters.query}
                onChange={(value) => onChange('query', value)}
            />

            <select
                className="favorites-toolbar__select"
                aria-label="Tür"
                value={filters.genre}
                onChange={(event) => onChange('genre', event.target.value)}
            >
                <option value="">Tür</option>
                {genres.map((genre) => <option key={genre}>{genre}</option>)}
            </select>

            <select
                className="favorites-toolbar__select"
                aria-label="İzleme durumu"
                title="İzleme durumu henüz kullanılmıyor"
                disabled
            >
                <option>İzleme durumu</option>
            </select>

            <select
                className="favorites-toolbar__select favorites-toolbar__sort"
                aria-label="Sıralama"
                value={filters.sort}
                onChange={(event) => onChange('sort', event.target.value)}
            >
                {favoriteSortOptions.map(({value, label}) => (
                    <option key={value} value={value}>{label}</option>
                ))}
            </select>

            <ViewToggle value={view} onChange={onViewChange} />
        </div>
    );
}
