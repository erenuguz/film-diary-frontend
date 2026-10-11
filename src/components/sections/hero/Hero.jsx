import './Hero.css';
import HeroContent from './components/HeroContent';
import HeroVisual from './components/HeroVisual';

export default function Hero() {
    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="hero__inner">
                <HeroContent />
                <HeroVisual />
            </div>
        </section>
    );
}
