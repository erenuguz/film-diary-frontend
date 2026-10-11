import './GroupCard.css';

export default function GroupCard({group}) {
    return (
        <article className="group-card">
            <span className="group-card__demo">Örnek grup</span>

            <div className="group-card__heading">
                <h3 className="group-card__title">{group.name}</h3>

                <p className="group-card__description">{group.description}</p>
            </div>

            <ul className="group-card__members">
                {group.members.map((member) => (
                    <li className="group-card__member" key={member.id}>
                        <span className="group-card__member-name">
                            {member.name}
                        </span>

                        <span className="group-card__member-genres">
                            {member.genres}
                        </span>
                    </li>
                ))}
            </ul>
        </article>
    );
}
