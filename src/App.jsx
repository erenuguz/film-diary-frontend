import Footer from './components/layout/footer/Footer';
import Header from './components/layout/header/Header';
import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './routes/ScrollToTop';

export default function App() {
    return (
        <div className="app">
            <ScrollToTop />
            <Header />
            <main className="app__main">
                <AppRoutes />
            </main>
            <Footer />
        </div>
    );
}
