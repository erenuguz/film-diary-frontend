import './ActorPhoto.css';

export default function ActorPhoto({name, profileUrl}) {
    return (
        <div className="actor-card__photo" aria-hidden="true">
            <span>{name.trim()[0]?.toLocaleUpperCase('tr-TR')}</span>
            {profileUrl && (
                <img
                    src={profileUrl}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={(event) => { event.currentTarget.hidden = true; }}
                />
            )}
        </div>
    );
}
