import ProfileAvatar from '@/features/auth/components/profile-avatar/ProfileAvatar';
import './ProfilePageHeader.css';

export default function ProfilePageHeader({displayName, navigation}) {
    return (
        <header className="profile-page-header" data-has-navigation={Boolean(navigation)}>
            <div className="profile-page-header__identity">
                <ProfileAvatar displayName={displayName} />
                <p className="profile-page-header__name" title={displayName}>{displayName}</p>
            </div>
            {navigation}
        </header>
    );
}
