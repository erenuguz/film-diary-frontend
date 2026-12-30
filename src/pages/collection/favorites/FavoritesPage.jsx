import {useContext, useState} from 'react';
import Button from '@/components/ui/button/Button';
import {FavoritesContext} from '@/features/favorites/FavoritesContext';
import FavoriteCard from './components/favorite-card/FavoriteCard';
import FavoritesToolbar from './components/favorites-toolbar/FavoritesToolbar';
import {useFavoriteDetails} from './hooks/useFavoriteDetails';
import {getFavoriteGenres, getFavoriteKey, getFavoriteResults} from './utils/favoriteResults';
import './FavoritesPage.css';

const initialFilters = {mediaType: 'all', query: '', genres: [], sort: 'added-newest'};

export default function FavoritesPage() {
    const {favorites, status} = useContext(FavoritesContext);
    const [filters, setFilters] = useState(initialFilters);
    const [view, setView] = useState('grid');
    const {items, retry} = useFavoriteDetails(favorites);
    const counts = items.reduce((result, {mediaType}) => {
        result[mediaType] += 1;
        return result;
    }, {all: items.length, movie: 0, series: 0});
    const mediaItems = items.filter(({mediaType}) =>
        filters.mediaType === 'all' || mediaType === filters.mediaType,
    );
    const genres = getFavoriteGenres(mediaItems, filters.genres);
    const results = getFavoriteResults(mediaItems, filters);
    const waitingForDetails = mediaItems.some(({content, failed}) => !content && !failed);
    const hasFailedDetails = mediaItems.some(({failed}) => failed);
    const isFilteringDetails = Boolean(filters.query.trim() || filters.genres.length);
    const layoutClass = view === 'list' ? 'favorites-page__list' : 'favorites-page__grid';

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
        <section className="collection-page" aria-labelledby="favorites-page-title">
            <h1 id="favorites-page-title">Favorilerim</h1>
            {status === 'loading' && <p role="status">Favoriler yükleniyor…</p>}
            {status === 'error' && <p role="alert">Favoriler yüklenemedi.</p>}
            {status === 'ready' && (
                <FavoritesToolbar
                    counts={counts}
                    genres={genres}
                    genresLoading={waitingForDetails && genres.length === 0}
                    filters={filters}
                    onChange={changeFilter}
                    onGenreToggle={toggleGenre}
                    view={view}
                    onViewChange={setView}
                />
            )}
            {status === 'ready' && items.length === 0 && (
                <>
                    <p>Henüz favorin yok.</p>
                    <Button href="/discover" variant="secondary">İçerikleri Keşfet</Button>
                </>
            )}
            {status === 'ready' && items.length > 0 && results.length === 0 && (
                <p role="status">
                    {waitingForDetails ? 'Favoriler yükleniyor…' : 'Bu seçime uygun favori bulunamadı.'}
                </p>
            )}
            {isFilteringDetails && hasFailedDetails && (
                <p role="status">Bazı favorilerin bilgileri yüklenemedi. Filtreyi temizleyip tekrar deneyebilirsin.</p>
            )}
            {status === 'ready' && results.length > 0 && (
                <ul className={layoutClass}>
                    {results.map((item) => (
                        <FavoriteCard
                            key={getFavoriteKey(item)}
                            item={item}
                            view={view}
                            onRetry={retry}
                        />
                    ))}
                </ul>
            )}
        </section>
    );
}
