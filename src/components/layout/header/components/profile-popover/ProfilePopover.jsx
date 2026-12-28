import './ProfilePopover.css';
import {useContext, useState} from 'react';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';
const profileSections = [
    {
        title: 'Koleksiyonum',
        items: ['Favorilerim', 'İzleme Listem', 'Günlüğüm', 'Listelerim'],
    },
    {
        title: 'Hesabım',
        items: ['Profilim', 'Gruplarım', 'Hesap Ayarları'],
    },
];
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
            {profileSections.map(({title, items}) => (
                <div key={title} className="profile-popover__group">
                    <h3 className="profile-popover__group-title">{title}</h3>

                    <ul className="profile-popover__items">
                        {items.map((label) => (
                            <li key={label}>
                                <Button
                                    variant="ghost"
                                    size="small"
                                    className="profile-popover__item"
                                    disabled
                                    fullWidth
                                >
                                    {label}
                                </Button>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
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
