import HeroActions from './components/hero-actions/HeroActions';
import heroData from '../../data/heroData';
import './HeroContent.css';

export default function HeroContent() {
    return (
        <div className="hero-content">
            <p className="hero-content__eyebrow">{heroData.eyebrow}</p>

            <h1 id="hero-title" className="hero-content__title">
                {heroData.titleLines.map((line) => (
                    <span key={line}>{line} </span>
                ))}
            </h1>

            <p className="hero-content__description">{heroData.description}</p>

            <HeroActions />
        </div>
    );
}
