import {useContext} from 'react';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';
import ProfilePageHeader from './components/profile-page-header/ProfilePageHeader';
import './ProfilePageLayout.css';

export default function ProfilePageLayout({guestTitle, guestMessage, navigation, children}) {
    const {user, status} = useContext(AuthContext);

    return (
        <div className="profile-page">
            {status === 'loading' && <p role="status">Oturum kontrol ediliyor…</p>}
            {status === 'error' && <p role="alert">Oturum bilgisi alınamadı.</p>}
            {status === 'ready' && !user && (
                <div className="profile-page__guest">
                    {guestTitle && <h1>{guestTitle}</h1>}
                    <p>{guestMessage}</p>
                    <Button popoverTarget="header-login-popover">Giriş Yap</Button>
                </div>
            )}
            {user && (
                <>
                    <ProfilePageHeader displayName={user.displayName} navigation={navigation} />
                    <div className="profile-page__content">{children}</div>
                </>
            )}
        </div>
    );
}
