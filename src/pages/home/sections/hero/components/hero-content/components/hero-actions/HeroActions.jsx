import DiscoverButton from './components/discover-button/DiscoverButton';
import RegisterButton from './components/register-button/RegisterButton';
import './HeroActions.css';

export default function HeroActions() {
    return (
        <div className="hero-actions">
            <DiscoverButton />
            <RegisterButton />
        </div>
    );
}
