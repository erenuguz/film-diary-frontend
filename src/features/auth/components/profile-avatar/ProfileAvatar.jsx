import {useState} from 'react';
import {avatarUrl} from '@/features/profiles/api/profilesApi';
import './ProfileAvatar.css';
export default function ProfileAvatar({displayName='',username,hasAvatar=false}) {
    const [failed,setFailed]=useState(null);
    const src=username&&hasAvatar?avatarUrl(username):null;
    const initial=[...displayName][0]?.toLocaleUpperCase('tr-TR')||'?';
    return <span className="profile-avatar" aria-hidden="true">{src&&failed!==src?<img src={src} alt="" onError={()=>setFailed(src)}/>:initial}</span>;
}
