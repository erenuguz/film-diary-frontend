import Header from '@/components/layout/header/Header';
import Footer from '@/components/layout/footer/Footer';
import AppRoutes from '@/routes/AppRoutes';
import './App.css';
import {useLocation, useMatch} from 'react-router';
import ScrollToTop from '@/routes/ScrollToTop';

function App() {
    const {pathname} = useLocation();
    const movieDetail = useMatch('/movies/:movieId');
    const seriesDetail = useMatch('/series/:seriesId');
    const pageClass = [
        'app',
        pathname === '/discover' && 'app--discover',
        (movieDetail || seriesDetail) && 'app--content-detail',
    ].filter(Boolean).join(' ');

    return (
        <div className={pageClass}>
            <ScrollToTop />
            <Header />

            <main>
                <AppRoutes />
            </main>

            <Footer />
        </div>
    );
}

export default App;
