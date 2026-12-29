import {useContext} from 'react';
import Button from '@/components/ui/button/Button';
import {FavoritesContext} from '@/features/favorites/FavoritesContext';
import FavoriteCard from './components/favorite-card/FavoriteCard';
import './FavoritesPage.css';

export default function FavoritesPage() {
    const {favorites, status} = useContext(FavoritesContext);

    return (
        <section className="collection-page" aria-labelledby="favorites-page-title">
            <h1 id="favorites-page-title">Favorilerim</h1>
            {status === 'loading' && <p role="status">Favoriler yükleniyor…</p>}
            {status === 'error' && <p role="alert">Favoriler yüklenemedi.</p>}
            {status === 'ready' && favorites.length === 0 && (
                <>
                    <p>Henüz favorin yok.</p>
                    <Button href="/discover" variant="secondary">İçerikleri Keşfet</Button>
                </>
            )}
            {status === 'ready' && favorites.length > 0 && (
                <ul className="favorites-page__grid">
                    {favorites.map(({mediaType, tmdbId}) => (
                        <FavoriteCard
                            key={mediaType + ':' + tmdbId}
                            mediaType={mediaType}
                            tmdbId={tmdbId}
                        />
                    ))}
                </ul>
            )}
        </section>
    );
}
