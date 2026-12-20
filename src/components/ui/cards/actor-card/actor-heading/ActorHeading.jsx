import './ActorHeading.css';

export default function ActorHeading({name, character}) {
    return (
        <>
            <p className="actor-card__name">{name}</p>
            {character?.trim() && (
                <p className="actor-card__character">{character}</p>
            )}
        </>
    );
}
