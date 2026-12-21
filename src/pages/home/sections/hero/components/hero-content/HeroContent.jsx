import HeroSlogan from './components/hero-slogan/HeroSlogan';
import HeroText from './components/hero-text/HeroText';
import HeroActions from './components/hero-actions/HeroActions';
import './HeroContent.css';

export default function HeroContent() {
    return (
        <div className="hero-content">
            <HeroSlogan />
            <HeroText />
            <HeroActions />
        </div>
    );
}