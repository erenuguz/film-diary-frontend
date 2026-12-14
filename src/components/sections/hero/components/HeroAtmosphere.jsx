import './HeroAtmosphere.css';

export default function HeroAtmosphere() {
    return (
        <div className="hero-atmosphere" aria-hidden="true">
            <span className="hero-atmosphere__mist-back" />
            <span className="hero-atmosphere__light" />
            <span className="hero-atmosphere__ash" />
            <span className="hero-atmosphere__mist-front" />
            <span className="hero-atmosphere__gust" />
            <span className="hero-atmosphere__embers" />
            <span className="hero-atmosphere__sparks" />
        </div>
    );
}
