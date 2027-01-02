import {useSearchParams} from 'react-router';
import Button from '@/components/ui/button/Button';
import Input from '@/components/ui/input/Input';
import SearchResult from '@/features/search/components/SearchResult';
import {searchLabels} from '@/features/search/data/searchLabels';
import {useGlobalSearch} from '@/features/search/hooks/useGlobalSearch';
import Skeleton from '@/components/ui/skeleton/Skeleton';
import './SearchPage.css';
export default function SearchPage() {
    const [params,setParams] = useSearchParams();
    const query = params.get('q') || '';
    const category = ['movie','series','users'].includes(params.get('type'))?params.get('type'):'all';
    const page = Math.max(1, Number.parseInt(params.get('page'),10)||1);
    const {loading,groups} = useGlobalSearch(query,category,category==='all'?1:page);
    function change(values,replace=false) {
        const next = new URLSearchParams(params);
        for(const [key,value] of Object.entries(values)) if(value) next.set(key,value); else next.delete(key);
        setParams(next,{replace});
    }
    return <section className="global-search-page">
        <h1>Site genelinde ara</h1>
        <form onSubmit={event=>event.preventDefault()}><Input type="search" aria-label="Film, dizi veya kullanıcı ara" autoFocus maxLength={60} placeholder="Film, dizi veya kullanıcı ara…" value={query} onChange={event=>change({q:event.target.value,page:''},true)}/></form>
        <div className="global-search-page__tabs" role="group" aria-label="Arama kategorisi">
            {[['all','Tümü'],...Object.entries(searchLabels)].map(([id,label])=><Button key={id} size="small" variant="secondary" aria-pressed={category===id} onClick={()=>change({type:id==='all'?'':id,page:''})}>{label}</Button>)}
        </div>
        {query.trim().length<2 && <p>En az iki karakter girerek aramaya başla.</p>}
        {loading && <Skeleton variant="text" count={4}/>}
        {groups.map(group=><section key={group.type} className="global-search-page__group">
            <h2>{searchLabels[group.type]}</h2>
            {group.failed?<p role="alert">Bu kategorideki sonuçlar yüklenemedi.</p>:!group.items.length?<p>Sonuç bulunamadı.</p>:<>
                <div className="global-search-page__results">{group.items.slice(0,category==='all'?6:20).map(item=><SearchResult key={item.id??item.username} item={item} type={group.type}/>)}</div>
                {category==='all'&&<Button size="small" variant="ghost" onClick={()=>change({type:group.type,page:''})}>Tüm sonuçları gör</Button>}
                {category!=='all'&&<div className="global-search-page__tabs"><Button variant="secondary" disabled={page<=1} onClick={()=>change({page:String(page-1)})}>Önceki</Button><span>Sayfa {page}</span><Button variant="secondary" disabled={group.hasMore===undefined?page>=Math.min(500,group.totalPages||1):!group.hasMore||page>=100} onClick={()=>change({page:String(page+1)})}>Sonraki</Button></div>}
            </>}
        </section>)}
    </section>;
}
