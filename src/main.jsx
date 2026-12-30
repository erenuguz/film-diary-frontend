import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router';
import './index.css';
import App from './App.jsx';
import ThemeProvider from './features/theme/ThemeProvider';
import AuthProvider from './features/auth/AuthProvider';
import FavoritesProvider from './features/favorites/FavoritesProvider';
import WatchlistProvider from './features/watchlist/WatchlistProvider';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ThemeProvider>
            <BrowserRouter>
                <AuthProvider>
                    <FavoritesProvider>
                        <WatchlistProvider>
                            <App />
                        </WatchlistProvider>
                    </FavoritesProvider>
                </AuthProvider>
            </BrowserRouter>
        </ThemeProvider>
    </StrictMode>
);
