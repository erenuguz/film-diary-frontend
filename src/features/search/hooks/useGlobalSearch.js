import {useEffect, useState} from 'react';
import {getDiscoverResults} from '@/features/catalog/api/discoverApi';
import {searchUsers} from '@/features/profiles/api/profilesApi';
const categories = ['movie','series','users'];
export function useGlobalSearch(query, category = 'all', page = 1) {
    const q = query.trim();
    const key = JSON.stringify([q,category,page]);
    const [snapshot,setSnapshot] = useState(null);
    useEffect(() => {
        if(q.length < 2) return;
        const controller = new AbortController();
        const signal = controller.signal;
        const timer = setTimeout(async () => {
            const types = category === 'all' ? categories : [category];
            const values = await Promise.allSettled(types.map(type => type === 'users' ? searchUsers(q,page,signal) : getDiscoverResults({category:type,query:q,page,signal})));
            if(signal.aborted) return;
            setSnapshot({key,groups:types.map((type,i) => values[i].status === 'fulfilled'
                ? {type,items:values[i].value.items,totalPages:values[i].value.totalPages,hasMore:values[i].value.hasMore}
                : {type,items:[],failed:true})});
        },300);
        return () => {clearTimeout(timer);controller.abort();};
    },[key,q,category,page]);
    return {loading:q.length>=2 && snapshot?.key!==key,groups:snapshot?.key===key?snapshot.groups:[]};
}
