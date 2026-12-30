import {Outlet} from 'react-router';
import ProfilePageLayout from '@/components/layout/profile-page/ProfilePageLayout';
import SettingsNav from './components/settings-nav/SettingsNav';
import './SettingsLayout.css';

export default function SettingsLayout() {
    return (
        <ProfilePageLayout guestMessage="Ayarlarını görmek için giriş yap.">
            <div className="settings-layout__body">
                <SettingsNav />
                <Outlet />
            </div>
        </ProfilePageLayout>
    );
}
