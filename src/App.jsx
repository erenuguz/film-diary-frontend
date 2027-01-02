import MobileBottomNav from './components/layout/header/components/mobile/MobileBottomNav';
import PendingMediaActions from '@/features/auth/components/pending-media-actions/PendingMediaActions';
import Footer from './components/layout/footer/Footer';
import Header from './components/layout/header/Header';
import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './routes/ScrollToTop';

export default function App() {
    return (
        <div className="app">
            <ScrollToTop />
            <a className="skip-link" href="#main-content">İçeriğe geç</a>
            <Header />
            <main className="app__main" id="main-content" tabIndex={-1}>
                <AppRoutes />
            </main>
            <Footer />
            <MobileBottomNav />
            <PendingMediaActions/>
        </div>
    );
}
