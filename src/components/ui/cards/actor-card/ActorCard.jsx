import ActorHeading from './actor-heading/ActorHeading';
import ActorPhoto from './actor-photo/ActorPhoto';
import './ActorCard.css';

export default function ActorCard({actor}) {
    const {name, character, profileUrl} = actor;

    return (
        <div className="actor-card">
            <ActorPhoto name={name} profileUrl={profileUrl} />
            <ActorHeading name={name} character={character} />
        </div>
    );
}
