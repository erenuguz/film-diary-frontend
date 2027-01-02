import {Link} from 'react-router';
import FallbackImage from '@/components/ui/fallback-image/FallbackImage';
import ProfileAvatar from '@/features/auth/components/profile-avatar/ProfileAvatar';
import {profileHref} from '@/features/profiles/api/profilesApi';
import './SearchResult.css';
export default function SearchResult({item,type,onClick}) {
    const user = type === 'users';
    const title = user ? item.displayName : item.title;
    const href = user ? profileHref(item.username) : `/${type==='movie'?'movies':'series'}/${item.id}`;
    return <Link to={href} className="global-search-result" onClick={onClick}>
        {user ? <ProfileAvatar displayName={title} username={item.username} hasAvatar={item.hasAvatar}/>
            : <FallbackImage src={item.posterUrl} alt="" kind={type==='movie'?'film':'tv'} loading="lazy" className="global-search-result__poster"/>}
        <span><strong>{title}</strong><small>{user?'@'+item.username:[type==='movie'?'Film':'Dizi',(item.releaseDate||item.firstAirDate)?.slice(0,4)].filter(Boolean).join(' · ')}</small></span>
    </Link>;
}
