import './ActorCard.css';

export default function ActorCard({actor}) {
    return (
        <div className="actor-card">
            <div className="actor-card__photo" aria-hidden="true">
                <span>{actor.name.trim()[0]?.toLocaleUpperCase('tr-TR')}</span>
                {actor.profileUrl && (
                    <img
                        src={actor.profileUrl}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        onError={(event) => { event.currentTarget.hidden = true; }}
                    />
                )}
            </div>
            <p className="actor-card__name">{actor.name}</p>
            {actor.character?.trim() && (
                <p className="actor-card__character">{actor.character}</p>
            )}
        </div>
    );
}
