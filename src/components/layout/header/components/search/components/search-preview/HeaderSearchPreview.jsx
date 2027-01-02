import {useEffect,useId,useRef,useState} from 'react';
import {useLocation,useNavigate} from 'react-router';
import Input from '@/components/ui/input/Input';
import Icon from '@/components/ui/icon/Icon';
import SearchResult from '@/features/search/components/SearchResult';
import {searchLabels} from '@/features/search/data/searchLabels';
import {useGlobalSearch} from '@/features/search/hooks/useGlobalSearch';
import '../../HeaderSearch.css';

export default function HeaderSearchPreview() {
    const [query,setQuery]=useState('');
    const [open,setOpen]=useState(false);
    const {loading,groups}=useGlobalSearch(open?query:'');
    const id=useId(),panel=useRef(null),input=useRef(null),root=useRef(null);
    const navigate=useNavigate();
    const {key}=useLocation();
    function close() {if(panel.current?.matches(':popover-open'))panel.current.hidePopover();setOpen(false);}
    function show() {
        if(!panel.current?.matches(':popover-open')){
            const bounds=input.current.getBoundingClientRect();
            panel.current.style.setProperty('--search-top',bounds.bottom+8+'px');
            panel.current.style.setProperty('--search-right',Math.max(12,window.innerWidth-bounds.right)+'px');
            panel.current.showPopover();
        }
        setOpen(true);
    }
    useEffect(()=>{
        function outside(event){if(!root.current?.contains(event.target)){panel.current?.hidePopover();setOpen(false);}}
        function resize(){panel.current?.hidePopover();setOpen(false);}
        document.addEventListener('pointerdown',outside);
        window.addEventListener('resize',resize);
        return()=>{document.removeEventListener('pointerdown',outside);window.removeEventListener('resize',resize);};
    },[]);
    useEffect(()=>{
        const popover=panel.current;
        return()=>{if(popover?.matches(':popover-open'))popover.hidePopover();};
    },[key]);
    function submit(event){event.preventDefault();if(query.trim().length<2)return;close();navigate('/search?'+new URLSearchParams({q:query.trim()}));}
    function keys(event){
        if(event.key==='Escape'){event.preventDefault();input.current?.focus();close();}
        if(event.key==='ArrowDown'||event.key==='ArrowUp'){
            const links=[...panel.current.querySelectorAll('a')];
            if(!links.length)return;
            event.preventDefault();
            const index=links.indexOf(document.activeElement);
            links[(index+(event.key==='ArrowDown'?1:-1)+links.length)%links.length]?.focus();
        }
    }
    return <form ref={root} className="header-search" onSubmit={submit} onKeyDown={keys} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))close();}}>
        <Icon name="search" size={18}/>
        <Input ref={input} type="search" maxLength={60} placeholder="Film, dizi, kullanıcı ara" aria-label="Site genelinde ara" aria-controls={id} aria-expanded={open}
            value={query} onFocus={show} onChange={event=>{setQuery(event.target.value);show();}}/>
        <div id={id} ref={panel} popover="manual" className="header-search__panel">
            {query.trim().length<2&&<p>En az iki karakter gir.</p>}
            {loading&&<p role="status">Aranıyor…</p>}
            {groups.map(group=><div key={group.type}><h3>{searchLabels[group.type]}</h3>{group.failed?<p>Sonuçlar yüklenemedi.</p>:group.items.length?group.items.slice(0,2).map(item=><SearchResult key={item.id??item.username} type={group.type} item={item} onClick={close}/>):<p>Sonuç bulunamadı.</p>}</div>)}
            {query.trim().length>=2&&<button className="button button--secondary button--small" type="submit">Tüm sonuçları gör</button>}
            <button className="button button--ghost button--small" type="button" onClick={close}>Kapat</button>
        </div>
    </form>;
}
