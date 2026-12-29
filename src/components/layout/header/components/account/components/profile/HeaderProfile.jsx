import './HeaderProfile.css';
import Button from '@/components/ui/button/Button';
import ProfileAvatar from '@/features/auth/components/profile-avatar/ProfileAvatar';

export default function HeaderProfile({displayName}) {
    return (
        <Button
            type="button"
            variant="ghost"
            className="header-profile"
            popoverTarget="header-profile-popover"
        >
            <ProfileAvatar displayName={displayName} />
            <span className="header-profile__name">{displayName}</span>
        </Button>
    );
}
