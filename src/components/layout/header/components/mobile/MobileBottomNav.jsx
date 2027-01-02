import {useContext} from 'react';
import {NavLink} from 'react-router';
import {AuthContext} from '@/features/auth/AuthContext';
import Icon from '@/components/ui/icon/Icon';
import Button from '@/components/ui/button/Button';
import {profileHref} from '@/features/profiles/api/profilesApi';
import './MobileBottomNav.css';
export default function MobileBottomNav() {
    const {user,status}=useContext(AuthContext);
    const items=[['/discover','film','Keşfet'],['/search','search','Ara'],...(user?[['/my','bookmark','Arşiv'],[profileHref(user.username),'user','Profil']]:[])];
    return <nav className="mobile-bottom-nav" aria-label="Mobil ana menü">
        {items.map(([to,icon,label])=><NavLink key={to} to={to}><Icon name={icon}/><span>{label}</span></NavLink>)}
        {!user&&status==='ready'&&<Button variant="ghost" popoverTarget="header-login-popover"><Icon name="user"/><span>Giriş</span></Button>}
    </nav>;
}
