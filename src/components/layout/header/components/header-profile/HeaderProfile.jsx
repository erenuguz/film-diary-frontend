import './HeaderProfile.css';
import Button from '@/components/ui/button/Button';

export default function HeaderProfile({displayName}) {
    const initial = [...displayName][0]?.toLocaleUpperCase('tr-TR');

    return (
    <Button
        type="button"
        variant="ghost"
        className="header-profile"
        popoverTarget="header-profile-popover"
    >
        <span className="header-profile__avatar" aria-hidden="true">
            {initial}
        </span>
        <span className="header-profile__name">{displayName}</span>
    </Button>
);
}
