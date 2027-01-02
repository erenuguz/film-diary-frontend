import {useContext, useState} from 'react';
import {WatchedContext} from '@/features/watched/WatchedContext';
import {useAppearance} from '@/features/settings/appearance/AppearanceContext';
import '@/components/ui/cards/shared/poster-grid.css';
import Button from '@/components/ui/button/Button';
import CollectionMediaCard from './components/collection-media-card/CollectionMediaCard';
import CollectionMediaToolbar from './components/collection-media-toolbar/CollectionMediaToolbar';
import {useCollectionMediaDetails} from './hooks/useCollectionMediaDetails';
import {getCollectionGenres, getCollectionItemKey, getCollectionResults} from './utils/collectionMediaResults';
import './CollectionMediaPage.css';

const initialFilters = {mediaType: 'all', query: '', genres: [], sort: 'added-newest', watchStatus: 'all'};

export default function CollectionMediaPage({
    entries, status, title, description, headingAction, searchLabel, emptyMessage,
    renderUnavailableAction, renderItemDetails, sortGroups, showWatchStatus, listNotice,
}) {
    const watched = useContext(WatchedContext);
    const {settings} = useAppearance();
    const [filters, setFilters] = useState(initialFilters);
    const [view, setView] = useState('grid');
    const {items, retry} = useCollectionMediaDetails(entries);
    const counts = items.reduce((result, {mediaType}) => {
        result[mediaType] += 1;
        return result;
    }, {all: items.length, movie: 0, series: 0});
    const mediaItems = items.filter(({mediaType}) =>
        filters.mediaType === 'all' || mediaType === filters.mediaType,
    );
    const filteredItems = showWatchStatus === false
        || watched.status !== 'ready' || filters.watchStatus === 'all'
        ? mediaItems
        : mediaItems.filter(({mediaType, tmdbId}) =>
            watched.hasItem(mediaType, tmdbId) === (filters.watchStatus === 'watched'),
        );
    const genres = getCollectionGenres(filteredItems, filters.genres);
    const results = getCollectionResults(filteredItems, filters);
    const waitingForDetails = mediaItems.some(({content, failed}) => !content && !failed);
    const hasFailedDetails = mediaItems.some(({failed}) => failed);
    const isFilteringDetails = Boolean(filters.query.trim() || filters.genres.length);
    const layoutClass = view === 'list' ? 'collection-media-page__list' : 'collection-media-page__grid';

    function changeFilter(name, value) {
        setFilters((previous) => ({
            ...previous,
            [name]: value,
            ...(name === 'mediaType' ? {genres: []} : {}),
        }));
    }

    function toggleGenre(genre) {
        setFilters((previous) => ({
            ...previous,
            genres: previous.genres.includes(genre)
                ? previous.genres.filter((selected) => selected !== genre)
                : [...previous.genres, genre],
        }));
    }

    return (
        <section className="collection-page" aria-labelledby="collection-media-page-title">
            {headingAction}
            <h1 id="collection-media-page-title">{title}</h1>
            {description && <p>{description}</p>}
            {status === 'loading' && <p role="status">Liste yükleniyor…</p>}
            {status === 'error' && <p role="alert">Liste yüklenemedi.</p>}
            {status === 'ready' && (
                <CollectionMediaToolbar
                    counts={counts}
                    genres={genres}
                    genresLoading={waitingForDetails && genres.length === 0}
                    filters={filters}
                    searchLabel={searchLabel}
                    onChange={changeFilter}
                    onGenreToggle={toggleGenre}
                    view={view}
                    onViewChange={setView}
                    sortGroups={sortGroups}
                    showWatchStatus={showWatchStatus}
                    watchedStatus={watched.status}
                />
            )}
            {status === 'ready' && items.length > 0 && listNotice}
            {status === 'ready' && items.length === 0 && (
                <>
                    <p>{emptyMessage}</p>
                    <Button href="/discover" variant="secondary">İçerikleri Keşfet</Button>
                </>
            )}
            {status === 'ready' && items.length > 0 && results.length === 0 && (
                <p role="status">
                    {waitingForDetails ? 'İçerikler yükleniyor…' : 'Bu seçime uygun içerik bulunamadı.'}
                </p>
            )}
            {isFilteringDetails && hasFailedDetails && (
                <p role="status">Bazı içeriklerin bilgileri yüklenemedi. Filtreyi temizleyip tekrar deneyebilirsin.</p>
            )}
            {status === 'ready' && results.length > 0 && (
                <ul className={layoutClass} data-poster-size={view === 'grid' ? settings.posterSize : undefined}>
                    {results.map((item) => (
                        <CollectionMediaCard
                            key={getCollectionItemKey(item)}
                            item={item}
                            view={view}
                            onRetry={retry}
                            renderUnavailableAction={renderUnavailableAction}
                            renderItemDetails={renderItemDetails}
                        />
                    ))}
                </ul>
            )}
        </section>
    );
}
