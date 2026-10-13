import Header from '@/components/layout/header/Header';
import Footer from '@/components/layout/footer/Footer';
import AppRoutes from '@/routes/AppRoutes';
import './App.css';
import {useLocation} from 'react-router';
import ScrollToTop from '@/routes/ScrollToTop';

function App() {
    const {pathname} = useLocation();

    return (
        <div className={pathname === '/discover' ? 'app app--discover' : 'app'}>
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
