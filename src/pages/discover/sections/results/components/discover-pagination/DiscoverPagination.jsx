import './DiscoverPagination.css';

function pageNumbers(page,total) {
    const values = [...new Set([1,total,...Array.from({length:5},(_,i)=>page+i-2).filter(n=>n>=1&&n<=total)])].sort((a,b)=>a-b);
    return values.flatMap((value,index)=>index>0&&value-values[index-1]>1?['gap-'+value,value]:[value]);
}

export default function DiscoverPagination({page,totalPages,loading,onPageChange}) {
    const total=Math.min(500,totalPages||1);
    return <nav className="discover-pagination" aria-label="İçerik sayfaları">
        <span className="discover-pagination__info" aria-live="polite">{page} / {total} sayfa</span>
        <div className="discover-pagination__actions">
            <button type="button" disabled={loading||page<=1} onClick={()=>onPageChange(page-1)}>Önceki</button>
            {pageNumbers(page,total).map(value=>typeof value==='string'?<span className="discover-pagination__number" key={value}>…</span>:<button className="discover-pagination__number" type="button" key={value} disabled={loading||value===page} aria-current={value===page?'page':undefined} aria-label={value+'. sayfa'} onClick={()=>onPageChange(value)}>{value}</button>)}
            <button type="button" disabled={loading||page>=total} onClick={()=>onPageChange(page+1)}>Sonraki</button>
        </div>
    </nav>;
}
