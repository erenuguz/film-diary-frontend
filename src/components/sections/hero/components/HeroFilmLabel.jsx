import './HeroFilmLabel.css';

export default function HeroFilmLabel({title}) {
    if (!title) return null;

    return (
        <span className="hero-film-label">
            <span className="hero-film-label__title">{title}</span>
        </span>
    );
}
