import {useContext} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import {FavoritesContext} from '@/features/favorites/FavoritesContext';
import {WatchlistContext} from '@/features/watchlist/WatchlistContext';
import {WatchedContext} from '@/features/watched/WatchedContext';
import Button from '@/components/ui/button/Button';
import Icon from '@/components/ui/icon/Icon';
import './MemberHome.css';

export default function MemberHome() {
    const {user}=useContext(AuthContext);
    const favorites=useContext(FavoritesContext);
    const watchlist=useContext(WatchlistContext);
    const watched=useContext(WatchedContext);
    const links=[
        {href:'/my/watchlist',label:'İzleme listem',icon:'bookmark',count:watchlist.status==='ready'?watchlist.items.length:null},
        {href:'/my/series',label:'Dizilerim',icon:'tv',count:null},
        {href:'/my/favorites',label:'Favorilerim',icon:'heart',count:favorites.status==='ready'?favorites.favorites.length:null},
        {href:'/my/watched',label:'İzlediklerim',icon:'check',count:watched.status==='ready'?watched.items.filter(item=>item.mediaType==='movie').length:null},
    ];
    return <section className="member-home" aria-labelledby="member-home-title">
        <div className="member-home__heading">
            <div><p>Film Diary</p><h1 id="member-home-title">Merhaba, {user.displayName}</h1><p>Koleksiyonun ve izleme ilerlemen bir arada.</p></div>
            <Button href="/discover">İçerikleri keşfet</Button>
        </div>
        <div className="member-home__shortcuts">
            {links.map(item=><Button key={item.href} href={item.href} variant="secondary" className="member-home__shortcut">
                <Icon name={item.icon}/><span>{item.label}</span>{item.count!==null&&<strong>{item.count}</strong>}
            </Button>)}
        </div>
    </section>;
}
