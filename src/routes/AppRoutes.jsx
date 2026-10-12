import {Routes, Route} from 'react-router';
import HomePage from '@/pages/home/HomePage';
import DiscoverPage from '@/pages/discover/DiscoverPage';

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/discover" element={<DiscoverPage />} />
        </Routes>
    );
}
