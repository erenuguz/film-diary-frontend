import {useContext} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import ContinueWatching from './sections/continue-watching/ContinueWatching';
import Hero from './sections/hero/Hero';
import FeaturedMovies from './sections/featured-movies/FeaturedMovies';
import FeaturedSeries from './sections/featured-series/FeaturedSeries';
import MemberHome from './sections/member-home/MemberHome';

export default function HomePage() {
    const {user,status}=useContext(AuthContext);
    return <>
        {user?<MemberHome/>:status==='loading'?<div className="member-home" role="status">Yükleniyor…</div>:<Hero/>}
        <ContinueWatching/>
        <FeaturedMovies/>
        <FeaturedSeries/>
    </>;
}
