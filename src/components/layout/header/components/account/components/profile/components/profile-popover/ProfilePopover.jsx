import './ProfilePopover.css';
import {useContext, useState} from 'react';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';
import ProfileMenu from './components/profile-menu/ProfileMenu';

export default function ProfilePopover({user}) {
    const {signOut} = useContext(AuthContext);
    const [isSigningOut, setIsSigningOut] = useState(false);
    const [error, setError] = useState('');

    async function handleSignOut() {
        setIsSigningOut(true);
        setError('');

        try {
            await signOut();
        } catch {
            setError('Çıkış yapılamadı. Lütfen tekrar dene.');
            setIsSigningOut(false);
        }
    }
    return (
        <section
            id="header-profile-popover"
            className="profile-popover"
            popover="auto"
            aria-labelledby="header-profile-name"
        >
            <h2 id="header-profile-name">{user.displayName}</h2>
            <p>@{user.username}</p>
            <ProfileMenu user={user} />
            {error && <p role="alert">{error}</p>}

            <Button
                type="button"
                variant="ghost"
                className="profile-popover__logout"
                onClick={handleSignOut}
                disabled={isSigningOut}
                fullWidth
            >
                {isSigningOut ? 'Çıkış yapılıyor…' : 'Çıkış Yap'}
            </Button>
        </section>
    );
}
