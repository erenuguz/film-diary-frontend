import ActorInfo from './ActorInfo';
import ActorPhoto from './ActorPhoto';
import './ActorCard.css';

export default function ActorCard({actor}) {
    const {name, character, profileUrl} = actor;

    return (
        <div className="actor-card">
            <ActorPhoto name={name} profileUrl={profileUrl} />
            <ActorInfo name={name} character={character} />
        </div>
    );
}
