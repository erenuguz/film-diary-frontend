import {useContext,useState} from 'react';
import {RatingsContext,ratingKey} from '../../RatingsContext';
import Button from '@/components/ui/button/Button';
import Select from '@/components/ui/input/Select';

export default function QuickRating({mediaType,tmdbId}) {
    const ratings=useContext(RatingsContext);
    const [pending,setPending]=useState(false);
    const [error,setError]=useState('');
    const value=ratings.scores?.get(ratingKey(mediaType,tmdbId));
    async function save(score) {
        if(pending||ratings.status!=='ready'||score===value)return;
        setPending(true);setError('');
        try{if(!await ratings.save(mediaType,tmdbId,score))setError('Puan kaydedilemedi. Tekrar dene.');}
        catch(failure){setError(failure.message||'Puan kaydedilemedi.');}
        finally{setPending(false);}
    }
    return <div className="list-picker__rating">
        {ratings.status==='error'?<Button size="small" variant="secondary" onClick={ratings.retry}>Puanı tekrar yükle</Button>:<>
            <label>Senin puanın<Select disabled={ratings.status!=='ready'||pending} value={value??''} onChange={event=>save(Number(event.target.value))}>
                <option value="" disabled>1–10</option>{Array.from({length:10},(_,i)=><option key={i+1} value={i+1}>{i+1}/10</option>)}
            </Select></label>
            {value!=null&&<Button size="small" variant="ghost" disabled={pending} onClick={()=>save(null)}>Puanı kaldır</Button>}
        </>}
        {error&&<p role="alert">{error}</p>}
    </div>;
}
