import {Navigate, Routes, Route} from 'react-router';
import ProfilePage from '@/pages/profile/ProfilePage';
import SearchPage from '@/pages/search/SearchPage';
import ProfileSettings from '@/pages/settings/profile/ProfileSettings';
import PrivacySettings from '@/pages/settings/privacy/PrivacySettings';
import HomePage from '@/pages/home/HomePage';
import DiscoverPage from '@/pages/discover/DiscoverPage';
import PrivacyPage from '@/pages/legal/PrivacyPage';
import TermsPage from '@/pages/legal/TermsPage';
import AboutPage from '@/pages/about/AboutPage';
import StatusPage from '@/pages/status/StatusPage';
import ContentPage from '@/pages/content/ContentPage';
import EmailConfirmPage from '@/pages/auth/email-confirm/EmailConfirmPage';
import PasswordResetPage from '@/pages/auth/password-reset/PasswordResetPage';
import RegisterPage from '@/pages/auth/register/RegisterPage';
import SettingsLayout from '@/pages/settings/SettingsLayout';
import AccountSettings from '@/pages/settings/account/AccountSettings';
import AppearanceSettings from '@/pages/settings/appearance/AppearanceSettings';
import SessionSettings from '@/pages/settings/session/SessionSettings';
import SecuritySettings from '@/pages/settings/security/SecuritySettings';
import DataSettings from '@/pages/settings/data-export/DataSettings';
import collectionTabs from '@/features/collection/data/collectionTabs';
import CollectionLayout from '@/pages/collection/CollectionLayout';
import MyCommentsPage from '@/pages/collection/comments/MyCommentsPage';
import FavoritesPage from '@/pages/collection/favorites/FavoritesPage';
import WatchedPage from '@/pages/collection/watched/WatchedPage';
import MySeriesPage from '@/pages/collection/series/MySeriesPage';
import WatchlistPage from '@/pages/collection/watchlist/WatchlistPage';

import ModerationPage from '@/pages/moderation/ModerationPage';
import SharedListPage from '@/pages/collection/shared-list/SharedListPage';
import ListsPage from '@/pages/collection/lists/ListsPage';
import ListDetailPage from '@/pages/collection/lists/detail/ListDetailPage';

const collectionPages = {series: MySeriesPage, favorites: FavoritesPage, watchlist: WatchlistPage, watched: WatchedPage, lists: ListsPage, comments: MyCommentsPage};

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/users/:username" element={<ProfilePage />} />
            <Route path="/discover" element={<DiscoverPage />} />
            <Route path="/email-onayla" element={<EmailConfirmPage/>} />
            <Route path="/parola-sifirla" element={<PasswordResetPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/settings" element={<SettingsLayout />}>
                <Route index element={<Navigate to="account" replace />} />
                <Route path="account" element={<AccountSettings />} />
                <Route path="appearance" element={<AppearanceSettings />} />
                <Route path="security" element={<SecuritySettings />} />
                <Route path="session" element={<SessionSettings />} />
                <Route path="data" element={<DataSettings />} />
                <Route path="privacy" element={<PrivacySettings />} />
                <Route path="profile" element={<ProfileSettings />} />
                <Route path="notifications" element={<Navigate to="../account" replace />} />
            </Route>
            <Route path="/my" element={<CollectionLayout />}>
                <Route index element={<Navigate to="watchlist" replace />} />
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
            <Route path="/moderasyon" element={<ModerationPage />} />
            <Route path="/listeler/:shareId" element={<SharedListPage />} />
            <Route path="/privacy" element={<PrivacyPage/>} />
            <Route path="/terms" element={<TermsPage/>} />
            <Route path="/about" element={<AboutPage />} />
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
