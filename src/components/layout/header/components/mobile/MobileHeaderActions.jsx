import ThemeToggle from '@/features/theme/components/theme-toggle/ThemeToggle';
import HeaderProfile from '../account/components/profile/HeaderProfile';
export default function MobileHeaderActions({user}) {
    return <div className="header__mobile-actions">{user&&<HeaderProfile displayName={user.displayName}/>}<ThemeToggle/></div>;
}
