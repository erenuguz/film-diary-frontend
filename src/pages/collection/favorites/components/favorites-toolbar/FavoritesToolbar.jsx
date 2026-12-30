import Input from '@/components/ui/input/Input';
import ViewToggle from '@/components/ui/view-toggle/ViewToggle';
import {favoriteMediaTypes, favoriteSortOptions} from '../../data/favoriteControls';
import './FavoritesToolbar.css';

function ToolbarSelect({className = '', ...props}) {
    return (
        <span className={['favorites-toolbar__select-wrap', className].filter(Boolean).join(' ')}>
            <select className="favorites-toolbar__select" {...props} />
        </span>
    );
}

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

            <ToolbarSelect
                aria-label="Tür"
                value={filters.genre}
                onChange={(event) => onChange('genre', event.target.value)}
            >
                <option value="">Tür</option>
                {genres.map((genre) => <option key={genre}>{genre}</option>)}
            </ToolbarSelect>

            <ToolbarSelect
                aria-label="İzleme durumu"
                title="İzleme durumu henüz kullanılmıyor"
                disabled
            >
                <option>İzleme durumu</option>
            </ToolbarSelect>

            <ToolbarSelect
                className="favorites-toolbar__sort"
                aria-label="Sıralama"
                value={filters.sort}
                onChange={(event) => onChange('sort', event.target.value)}
            >
                {favoriteSortOptions.map(({value, label}) => (
                    <option key={value} value={value}>{label}</option>
                ))}
            </ToolbarSelect>

            <ViewToggle value={view} onChange={onViewChange} />
        </div>
    );
}
