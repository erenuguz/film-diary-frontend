import {Routes, Route} from 'react-router';
import HomePage from '@/pages/home/HomePage';
import DiscoverPage from '@/pages/discover/DiscoverPage';
import StatusPage from '@/pages/status/StatusPage';

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/discover" element={<DiscoverPage />} />
            <Route
                path="/diary"
                element={<StatusPage title="Günlüğüm hazırlanıyor" description="İzleme günlüğü yakında burada olacak." />}
            />
            <Route
                path="/groups"
                element={<StatusPage title="Gruplarım hazırlanıyor" description="Arkadaş grupların ve ortak öneriler yakında burada olacak." />}
            />
            <Route
                path="/login"
                element={<StatusPage title="Giriş sayfası hazırlanıyor" description="Giriş ekranı henüz kullanıma hazır değil." />}
            />
            <Route
                path="/register"
                element={<StatusPage title="Kayıt sayfası hazırlanıyor" description="Hesap oluşturma ekranı henüz kullanıma hazır değil." />}
            />
            <Route
                path="/about"
                element={<StatusPage title="Hakkında sayfası hazırlanıyor" description="Film Diary hakkında bilgiler yakında burada olacak." />}
            />
            <Route
                path="/movies/:movieId"
                element={<StatusPage title="Film detayları hazırlanıyor" description="Film bilgileri ve izleme işlemleri yakında burada olacak." />}
            />
            <Route
                path="/series/:seriesId"
                element={<StatusPage title="Dizi detayları hazırlanıyor" description="Dizi bilgileri ve izleme işlemleri yakında burada olacak." />}
            />
            <Route
                path="*"
                element={<StatusPage title="Sayfa bulunamadı" description="Bu adres için bir sayfa bulunamadı. Ana sayfaya dönebilir veya içerikleri keşfedebilirsin." />}
            />
        </Routes>
    );
}
