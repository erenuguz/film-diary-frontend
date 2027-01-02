import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router';
import './index.css';
import App from './App.jsx';
import AppearanceProvider from './features/settings/appearance/AppearanceProvider';
import ThemeProvider from './features/theme/ThemeProvider';
import AuthProvider from './features/auth/AuthProvider';
import FavoritesProvider from './features/favorites/FavoritesProvider';
import WatchedProvider from './features/watched/WatchedProvider';
import RatingsProvider from './features/ratings/RatingsProvider';
import WatchlistProvider from './features/watchlist/WatchlistProvider';
import ListsProvider from './features/lists/ListsProvider';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <AppearanceProvider>
                    <ThemeProvider>
                        <FavoritesProvider>
                            <WatchedProvider>
                                <WatchlistProvider>
                                    <RatingsProvider>
                                        <ListsProvider>
                                            <App />
                                        </ListsProvider>
                                    </RatingsProvider>
                                </WatchlistProvider>
                            </WatchedProvider>
                        </FavoritesProvider>
                    </ThemeProvider>
                </AppearanceProvider>
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>
);
