import Header from '@/components/layout/header/Header';
import Footer from '@/components/layout/footer/Footer';
import AppRoutes from '@/routes/AppRoutes';
import './App.css';

function App() {
    return (
        <>
            <Header />

            <main>
                <AppRoutes />
            </main>

            <Footer />
        </>
    );
}

export default App;
