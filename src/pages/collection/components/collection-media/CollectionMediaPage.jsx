import {useContext, useMemo, useState} from 'react';
import {WatchedContext} from '@/features/watched/WatchedContext';
import {useAppearance} from '@/features/settings/appearance/AppearanceContext';
import '@/components/ui/cards/shared/poster-grid.css';
import Button from '@/components/ui/button/Button';
import CollectionMediaCard from './components/collection-media-card/CollectionMediaCard';
import CollectionMediaToolbar from './components/collection-media-toolbar/CollectionMediaToolbar';
import {useCollectionMediaDetails} from './hooks/useCollectionMediaDetails';
import {getCollectionGenres, getCollectionItemKey, getCollectionResults} from './utils/collectionMediaResults';
import './CollectionMediaPage.css';

const PAGE_SIZE = 24;
const catalogSorts = new Set(['oldest', 'newest', 'rating', 'rating-asc']);

const initialFilters = {mediaType: 'all', query: '', genres: [], sort: 'added-newest', watchStatus: 'all'};

export default function CollectionMediaPage({
    entries, status, title, description, headingAction, headingDetails, retryLoad, searchLabel, emptyMessage,
    renderUnavailableAction, renderItemDetails, sortGroups, showWatchStatus, listNotice,
}) {
    const watched = useContext(WatchedContext);
    const {settings} = useAppearance();
    const [filters, setFilters] = useState(initialFilters);
    const [view, setView] = useState('grid');
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const [genresOpen, setGenresOpen] = useState(false);
    const watchedKeys = useMemo(() => new Set(watched.items.map(getCollectionItemKey)), [watched.items]);
    const watchStatus = showWatchStatus === false || watched.status !== 'ready' ? 'all' : filters.watchStatus;
    const {mediaType, sort} = filters;
    const needsAllDetails = genresOpen || Boolean(filters.query.trim() || filters.genres.length) || catalogSorts.has(sort);
    const eligible = useMemo(() => entries.filter((entry) =>
        (mediaType === 'all' || entry.mediaType === mediaType)
        && (watchStatus === 'all' || watchedKeys.has(getCollectionItemKey(entry)) === (watchStatus === 'watched')),
    ), [entries, mediaType, watchStatus, watchedKeys]);
    const requested = useMemo(() => needsAllDetails
        ? eligible
        : getCollectionResults(eligible, {query: '', genres: [], sort}).slice(0, visibleCount),
    [eligible, needsAllDetails, sort, visibleCount]);
    const {items, retry} = useCollectionMediaDetails(eligible, requested);
    const counts = entries.reduce((result, {mediaType}) => {
        result[mediaType] += 1;
        return result;
    }, {all: entries.length, movie: 0, series: 0});
    const genres = getCollectionGenres(items, filters.genres);
    const results = getCollectionResults(items, filters);
    const waitingForDetails = needsAllDetails && items.some(({content, failed}) => !content && !failed);
    const hasFailedDetails = items.some(({failed}) => failed);
    const layoutClass = view === 'list' ? 'collection-media-page__list' : 'collection-media-page__grid';

    function changeFilter(name, value) {
        setVisibleCount(PAGE_SIZE);
        setFilters((previous) => ({
            ...previous,
            [name]: value,
            ...(name === 'mediaType' ? {genres: []} : {}),
        }));
    }

    function toggleGenre(genre) {
        setVisibleCount(PAGE_SIZE);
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
            {headingDetails}
            {status === 'loading' && <p role="status">Liste yükleniyor…</p>}
            {status === 'error' && (
                <div>
                    <p role="alert">Liste yüklenemedi.</p>
                    {retryLoad && <Button size="small" variant="secondary" onClick={retryLoad}>Tekrar dene</Button>}
                </div>
            )}
            {status === 'ready' && (
                <CollectionMediaToolbar
                    counts={counts}
                    genres={genres}
                    genresLoading={waitingForDetails && genres.length === 0}
                    filters={filters}
                    searchLabel={searchLabel}
                    onChange={changeFilter}
                    onGenreToggle={toggleGenre}
                    onGenresOpenChange={setGenresOpen}
                    view={view}
                    onViewChange={setView}
                    sortGroups={sortGroups}
                    showWatchStatus={showWatchStatus}
                    watchedStatus={watched.status}
                />
            )}
            {status === 'ready' && entries.length > 0 && listNotice}
            {status === 'ready' && entries.length === 0 && (
                <>
                    <p>{emptyMessage}</p>
                    <Button href="/discover" variant="secondary">İçerikleri Keşfet</Button>
                </>
            )}
            {status === 'ready' && entries.length > 0 && results.length === 0 && (
                <p role="status">
                    {waitingForDetails ? 'İçerikler yükleniyor…' : 'Bu seçime uygun içerik bulunamadı.'}
                </p>
            )}
            {needsAllDetails && hasFailedDetails && (
                <p role="status">Bazı içeriklerin bilgileri yüklenemedi. Filtreyi temizleyip tekrar deneyebilirsin.</p>
            )}
            {status === 'ready' && results.length > 0 && (
                <ul className={layoutClass} data-poster-size={view === 'grid' ? settings.posterSize : undefined}>
                    {results.slice(0, visibleCount).map((item) => (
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
            {status === 'ready' && results.length > visibleCount && (
                <Button variant="secondary" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                    Daha fazla göster
                </Button>
            )}
        </section>
    );
}
