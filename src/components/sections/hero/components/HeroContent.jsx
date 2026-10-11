import heroData from '../data/heroData';
import './HeroContent.css';
import HeroActions from './HeroActions';

export default function HeroContent() {
    return (
        <div className="hero-content">
            <h1 id="hero-title" className="hero-content__title">
                {heroData.title}
            </h1>

            <p className="hero-content__description">{heroData.description}</p>
            <HeroActions />
        </div>
    );
}
