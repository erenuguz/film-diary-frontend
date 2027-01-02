import {useContext} from 'react';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';
import DiscoverButton from './components/discover-button/DiscoverButton';
import RegisterButton from './components/register-button/RegisterButton';
import './HeroActions.css';

export default function HeroActions() {
    const {user, status} = useContext(AuthContext);

    return (
        <div className="hero-actions">
            <DiscoverButton />
            {user && <Button href="/my" variant="secondary">Koleksiyonuma Git</Button>}
            {!user && status === 'ready' && <RegisterButton />}
        </div>
    );
}
