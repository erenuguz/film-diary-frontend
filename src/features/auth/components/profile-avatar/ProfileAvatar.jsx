import './ProfileAvatar.css';

export default function ProfileAvatar({displayName}) {
    const initial = [...displayName][0]?.toLocaleUpperCase('tr-TR');

    return (
        <span className="profile-avatar" aria-hidden="true">
            {initial}
        </span>
    );
}
