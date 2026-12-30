import {useContext} from 'react';
import {Outlet} from 'react-router';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';
import ProfileAvatar from '@/features/auth/components/profile-avatar/ProfileAvatar';
import SettingsNav from './components/settings-nav/SettingsNav';
import './SettingsLayout.css';

export default function SettingsLayout() {
    const {user, status} = useContext(AuthContext);

    return (
        <div className="settings-layout">
            {status === 'loading' && <p role="status">Oturum kontrol ediliyor…</p>}
            {status === 'error' && <p role="alert">Oturum bilgisi alınamadı.</p>}
            {status === 'ready' && (
                <>
                    <header className="settings-layout__header">
                        <h1>Ayarlar</h1>
                        {user && (
                            <div className="settings-layout__profile">
                                <ProfileAvatar displayName={user.displayName} />
                                <div>
                                    <p>{user.displayName}</p>
                                    <p>@{user.username}</p>
                                </div>
                            </div>
                        )}
                    </header>
                    {user ? (
                        <div className="settings-layout__body">
                            <SettingsNav />
                            <Outlet context={user} />
                        </div>
                    ) : (
                        <div className="settings-layout__guest">
                            <p>Ayarlarını görmek için giriş yap.</p>
                            <Button popoverTarget="header-login-popover">Giriş Yap</Button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
