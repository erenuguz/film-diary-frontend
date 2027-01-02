import Input from '@/components/ui/input/Input';
import ViewToggle from '@/components/ui/view-toggle/ViewToggle';
import CatalogSort from '@/components/ui/catalog-filters/catalog-sort/CatalogSort';
import {collectionMediaTypes, collectionSortGroups} from '../../data/collectionMediaControls';
import CollectionGenreFilter from './components/collection-genre-filter/CollectionGenreFilter';
import './CollectionMediaToolbar.css';

export default function CollectionMediaToolbar({
    counts, genres, genresLoading, filters, searchLabel, onChange, onGenreToggle, onGenresOpenChange, view, onViewChange,
    sortGroups = collectionSortGroups, showWatchStatus = true, watchedStatus,
}) {
    return (
        <div className="collection-media-toolbar">
            <div className="collection-media-toolbar__types" role="group" aria-label="İçerik türü">
                {collectionMediaTypes.map(({value, label}) => (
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

            <label className="collection-media-toolbar__search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                    <circle cx="10.5" cy="10.5" r="5.5" />
                    <path d="m15 15 4 4" strokeLinecap="round" />
                </svg>
                <Input
                    type="search"
                    aria-label={searchLabel}
                    placeholder={searchLabel}
                    value={filters.query}
                    onChange={(event) => onChange('query', event.target.value)}
                />
            </label>

            <CollectionGenreFilter
                genres={genres}
                loading={genresLoading}
                selectedGenres={filters.genres}
                onToggle={onGenreToggle}
                onOpenChange={onGenresOpenChange}
            />

            {showWatchStatus && (
                <span className="collection-media-toolbar__select-wrap">
                    <select
                        className="collection-media-toolbar__select"
                        aria-label="İzleme durumu"
                        title={watchedStatus === 'error' ? 'İzleme durumu yüklenemedi.' : undefined}
                        disabled={watchedStatus !== 'ready'}
                        value={filters.watchStatus}
                        onChange={(event) => onChange('watchStatus', event.target.value)}
                    >
                        <option value="all">İzleme durumu</option>
                        <option value="watched">İzlediklerim</option>
                        <option value="unwatched">İzlemediklerim</option>
                    </select>
                </span>
            )}

            <div className="collection-media-toolbar__sort">
                <CatalogSort
                    value={filters.sort}
                    onChange={(value) => onChange('sort', value)}
                    groups={sortGroups}
                />
            </div>

            <ViewToggle value={view} onChange={onViewChange} />
        </div>
    );
}
