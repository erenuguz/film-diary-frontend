import './Hero.css';
import HeroContent from './components/HeroContent';
import HeroVisual from './components/HeroVisual';
import {useHeroPosters} from './hooks/useHeroPosters';

export default function Hero() {
    const {posters} = useHeroPosters();

    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="hero__inner">
                <HeroContent />
                <HeroVisual posters={posters} />
            </div>
        </section>
    );
}
