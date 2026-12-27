import './ProfilePopover.css';

export default function ProfilePopover({user}) {
    return (
        <section
            id="header-profile-popover"
            className="profile-popover"
            popover="auto"
            aria-labelledby="header-profile-name"
        >
            <h2 id="header-profile-name">{user.displayName}</h2>
            <p>@{user.username}</p>
        </section>
    );
}
