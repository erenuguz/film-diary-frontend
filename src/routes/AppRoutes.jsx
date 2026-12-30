import {Navigate, Routes, Route} from 'react-router';
import HomePage from '@/pages/home/HomePage';
import DiscoverPage from '@/pages/discover/DiscoverPage';
import StatusPage from '@/pages/status/StatusPage';
import ContentPage from '@/pages/content/ContentPage';
import RegisterPage from '@/pages/auth/register/RegisterPage';
import collectionTabs from '@/features/collection/data/collectionTabs';
import CollectionLayout from '@/pages/collection/CollectionLayout';
import CollectionPlaceholder from '@/pages/collection/components/collection-placeholder/CollectionPlaceholder';
import FavoritesPage from '@/pages/collection/favorites/FavoritesPage';
import WatchlistPage from '@/pages/collection/watchlist/WatchlistPage';

const collectionPages = {favorites: FavoritesPage, watchlist: WatchlistPage};

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/discover" element={<DiscoverPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/my" element={<CollectionLayout />}>
                <Route index element={<Navigate to="favorites" replace />} />
                {collectionTabs.map(({id, label, href}) => {
                    const Page = collectionPages[id];

                    return (
                        <Route
                            key={id}
                            path={href}
                            element={Page ? <Page /> : <CollectionPlaceholder title={label} />}
                        />
                    );
                })}
            </Route>
            <Route
                path="/about"
                element={
                    <StatusPage
                        title="Hakkında sayfası hazırlanıyor"
                        description="Film Diary hakkında bilgiler yakında burada olacak."
                    />
                }
            />
            <Route
                path="/movies/:movieId"
                element={<ContentPage contentType="movie" />}
            />

            <Route
                path="/series/:seriesId"
                element={<ContentPage contentType="series" />}
            />
            <Route
                path="*"
                element={
                    <StatusPage
                        title="Sayfa bulunamadı"
                        description="Bu adres için bir sayfa bulunamadı. Ana sayfaya dönebilir veya içerikleri keşfedebilirsin."
                    />
                }
            />
        </Routes>
    );
}
