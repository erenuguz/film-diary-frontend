import {Navigate, Routes, Route} from 'react-router';
import HomePage from '@/pages/home/HomePage';
import DiscoverPage from '@/pages/discover/DiscoverPage';
import StatusPage from '@/pages/status/StatusPage';
import ContentPage from '@/pages/content/ContentPage';
import RegisterPage from '@/pages/auth/register/RegisterPage';
import SettingsLayout from '@/pages/settings/SettingsLayout';
import AccountSettings from '@/pages/settings/account/AccountSettings';
import AppearanceSettings from '@/pages/settings/appearance/AppearanceSettings';
import SessionSettings from '@/pages/settings/session/SessionSettings';
import SecuritySettings from '@/pages/settings/security/SecuritySettings';
import DataSettings from '@/pages/settings/data-export/DataSettings';
import PreviewSettings from '@/pages/settings/PreviewSettings';
import settingsSections from '@/pages/settings/data/settingsSections';
import collectionTabs from '@/features/collection/data/collectionTabs';
import CollectionLayout from '@/pages/collection/CollectionLayout';
import MyCommentsPage from '@/pages/collection/comments/MyCommentsPage';
import FavoritesPage from '@/pages/collection/favorites/FavoritesPage';
import WatchedPage from '@/pages/collection/watched/WatchedPage';
import WatchlistPage from '@/pages/collection/watchlist/WatchlistPage';

import ListsPage from '@/pages/collection/lists/ListsPage';
import ListDetailPage from '@/pages/collection/lists/detail/ListDetailPage';

const collectionPages = {favorites: FavoritesPage, watchlist: WatchlistPage, watched: WatchedPage, lists: ListsPage, comments: MyCommentsPage};

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/discover" element={<DiscoverPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/settings" element={<SettingsLayout />}>
                <Route index element={<Navigate to="account" replace />} />
                <Route path="account" element={<AccountSettings />} />
                <Route path="appearance" element={<AppearanceSettings />} />
                <Route path="security" element={<SecuritySettings />} />
                <Route path="session" element={<SessionSettings />} />
                <Route path="data" element={<DataSettings />} />
                {settingsSections.filter(({groups}) => groups).map(({path, label, groups}) => (
                    <Route key={path} path={path} element={<PreviewSettings title={label} groups={groups} />} />
                ))}
            </Route>
            <Route path="/my" element={<CollectionLayout />}>
                <Route index element={<Navigate to="favorites" replace />} />
                {collectionTabs.map(({id, href}) => {
                    const Page = collectionPages[id];

                    return (
                        <Route
                            key={id}
                            path={href}
                            element={<Page />}
                        />
                    );
                })}
                <Route path="lists/:listId" element={<ListDetailPage />} />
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
