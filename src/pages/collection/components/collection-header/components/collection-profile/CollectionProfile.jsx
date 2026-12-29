import ProfileAvatar from '@/features/auth/components/profile-avatar/ProfileAvatar';
import './CollectionProfile.css';

export default function CollectionProfile({displayName}) {
    return (
        <div className="collection-profile">
            <ProfileAvatar displayName={displayName} />
            <p className="collection-profile__name" title={displayName}>{displayName}</p>
        </div>
    );
}
