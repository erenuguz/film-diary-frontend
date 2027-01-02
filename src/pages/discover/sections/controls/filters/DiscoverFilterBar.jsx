import {useCallback,useEffect,useId,useState} from 'react';
import Button from '@/components/ui/button/Button';
import Modal from '@/components/ui/modal/Modal';
import DiscoverFilterGroups from './DiscoverFilterGroups';
import './DiscoverFilterBar.css';

export default function DiscoverFilterBar({filters,searching,watchedStatus}) {
    const [mobile,setMobile]=useState(()=>matchMedia('(max-width:767px)').matches);
    const [expanded,setExpanded]=useState(false);
    const [openFilter,setOpenFilter]=useState(null);
    const id=useId();
    const closeFilter=useCallback(()=>setOpenFilter(null),[]);
    useEffect(()=>{
        const m=matchMedia('(max-width:767px)');
        const update=()=>{setMobile(m.matches);setExpanded(false);setOpenFilter(null);};
        m.addEventListener('change',update);
        return()=>m.removeEventListener('change',update);
    },[]);
    function close(){setExpanded(false);closeFilter();}
    const groups=<DiscoverFilterGroups filters={filters} searching={searching} watchedStatus={watchedStatus} openFilter={openFilter} onToggle={label=>setOpenFilter(current=>current===label?null:label)} onClose={closeFilter}/>;
    return <div className="discover-filter-bar" role="group" aria-label="İçerik filtreleri">
        {mobile?<><button type="button" className="discover-filter-trigger discover-filter-bar__toggle" aria-expanded={expanded} aria-controls={expanded?id:undefined} onClick={()=>setExpanded(true)}>Filtreler</button>
            {expanded&&<Modal title="Filtreler" className="discover-mobile-filters" onClose={close}>
                <div className="discover-filter-bar__groups" id={id} data-expanded="true">{groups}</div>
                <div className="discover-mobile-filters__actions"><Button variant="secondary" onClick={filters.clearFilters}>Temizle</Button><Button onClick={close}>Sonuçları göster</Button></div>
            </Modal>}</>:<div className="discover-filter-bar__groups">{groups}</div>}
    </div>;
}
