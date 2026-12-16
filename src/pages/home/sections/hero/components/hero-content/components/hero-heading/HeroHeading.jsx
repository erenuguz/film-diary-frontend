export default function HeroHeading({eyebrow, titleLines}) {
    return (
        <>
            <p className="hero-content__eyebrow">{eyebrow}</p>

            <h1 id="hero-title" className="hero-content__title">
                {titleLines.map((line) => (
                    <span key={line}>{line} </span>
                ))}
            </h1>
        </>
    );
}
