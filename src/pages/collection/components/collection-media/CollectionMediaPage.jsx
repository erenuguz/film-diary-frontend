import {useContext, useMemo, useState} from 'react';
import {useSearchParams} from 'react-router';
import Skeleton from '@/components/ui/skeleton/Skeleton';
import EmptyState from '@/components/ui/empty-state/EmptyState';
import ErrorState from '@/components/ui/error-state/ErrorState';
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

function useCollectionRequest(entries, mediaType, watchStatus, watchedKeys, needsAllDetails, sort, visibleCount) {
    const eligible = useMemo(() => entries.filter(entry =>
        (mediaType === 'all' || entry.mediaType === mediaType)
        && (watchStatus === 'all' || watchedKeys.has(getCollectionItemKey(entry)) === (watchStatus === 'watched'))
    ), [entries, mediaType, watchStatus, watchedKeys]);
    const requested = useMemo(() => needsAllDetails
        ? eligible
        : getCollectionResults(eligible, {query: '', genres: [], sort}).slice(0, visibleCount),
    [eligible, needsAllDetails, sort, visibleCount]);
    return {eligible, requested};
}

export default function CollectionMediaPage({
    entries, status, title, description, headingAction, headingDetails, retryLoad, searchLabel, emptyMessage,
    renderUnavailableAction, renderItemDetails, sortGroups, showWatchStatus, listNotice,
}) {
    const watched = useContext(WatchedContext);
    const {settings} = useAppearance();
    const [params,setParams] = useSearchParams();
    const filters = {...initialFilters, mediaType: ['movie','series'].includes(params.get('type')) ? params.get('type') : 'all', query:params.get('q') || '', genres:params.getAll('genre'), sort:params.get('sort') || initialFilters.sort, watchStatus:['watched','unwatched'].includes(params.get('watch')) ? params.get('watch') : 'all'};
    const view = params.get('view') === 'list' ? 'list' : params.get('view') === 'grid' ? 'grid' : settings.discoverView;
    function setFilters(updater) {
        const next=updater(filters);
        const query=new URLSearchParams(params);
        const values={type:next.mediaType==='all'?'':next.mediaType,q:next.query,sort:next.sort===initialFilters.sort?'':next.sort,watch:next.watchStatus==='all'?'':next.watchStatus};
        for(const [key,value] of Object.entries(values)) {if(value)query.set(key,value);else query.delete(key);}
        query.delete('genre');next.genres.forEach(genre=>query.append('genre',genre));
        query.delete('limit');setParams(query,{replace:true,preventScrollReset:true});
    }
    function setView(value) {const next=new URLSearchParams(params);next.set('view',value);setParams(next,{replace:true,preventScrollReset:true});}
    const visibleCount = Math.max(PAGE_SIZE, Math.min(10000, Number.parseInt(params.get('limit'),10) || PAGE_SIZE));
    function setVisibleCount(update) {const next=new URLSearchParams(params);next.set('limit',String(typeof update==='function'?update(visibleCount):update));setParams(next,{replace:true,preventScrollReset:true});}
    const [genresOpen, setGenresOpen] = useState(false);
    const watchedKeys = useMemo(() => new Set(watched.items.map(getCollectionItemKey)), [watched.items]);
    const watchStatus = showWatchStatus === false || watched.status !== 'ready' ? 'all' : filters.watchStatus;
    const {mediaType, sort} = filters;
    const needsAllDetails = genresOpen || Boolean(filters.query.trim() || filters.genres.length) || catalogSorts.has(sort);
    const {eligible, requested} = useCollectionRequest(entries, mediaType, watchStatus, watchedKeys, needsAllDetails, sort, visibleCount);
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
            {headingDetails}
            {status === 'loading' && <Skeleton count={6}/>}
            {status === 'error' && (
                <ErrorState title="Liste yüklenemedi" onRetry={retryLoad}/>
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
            {status === 'ready' && entries.length > 0 && <p role="status">{waitingForDetails ? 'Filtreleniyor…' : results.length + ' içerik · ' + Math.min(visibleCount,results.length) + ' gösteriliyor'}</p>}
            {status === 'ready' && entries.length > 0 && listNotice}
            {status === 'ready' && entries.length === 0 && (
                <EmptyState title={emptyMessage}><Button href="/discover" variant="secondary">İçerikleri keşfet</Button></EmptyState>
            )}
            {status === 'ready' && entries.length > 0 && results.length === 0 && (
                waitingForDetails ? <Skeleton count={6}/> : <EmptyState title="Bu seçime uygun içerik bulunamadı"><Button variant="secondary" onClick={()=>setFilters(()=>initialFilters)}>Filtreleri temizle</Button></EmptyState>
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
