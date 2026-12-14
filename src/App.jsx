import Header from '@/components/layout/header/Header';
import Footer from '@/components/layout/footer/Footer';
import AppRoutes from '@/routes/AppRoutes';
import './App.css';
import {useLocation} from 'react-router';
import ScrollToTop from '@/routes/ScrollToTop';

function App() {
    const {pathname} = useLocation();
    const pageClass = [
        'app',
        pathname === '/' && 'app--home',
        pathname === '/discover' && 'app--discover',
    ].filter(Boolean).join(' ');

    return (
        <div className={pageClass}>
            <ScrollToTop />
            <Header />

            <main className="app__main">
                <AppRoutes />
            </main>

            <Footer />
        </div>
    );
}

export default App;
