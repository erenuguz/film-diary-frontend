import {useEffect,useState} from 'react';
import {getMovieDetails,getPopularMovies} from '@/features/catalog/api/movieApi';
import HeroBackground from './components/hero-background/HeroBackground';
import HeroContent from './components/hero-content/HeroContent';
import HeroFilmLabel from './components/hero-film-label/HeroFilmLabel';
import './Hero.css';

const curatedIds = (import.meta.env.VITE_HERO_MOVIE_IDS || '1423191').split(',').map(Number).filter(id=>Number.isInteger(id)&&id>0).slice(0,5);

export default function Hero() {
    const [movie,setMovie]=useState(null);
    useEffect(()=>{
        const controller=new AbortController();
        async function load(){
            for(const id of curatedIds){
                try {
                    const candidate=await getMovieDetails(id,controller.signal);
                    if(controller.signal.aborted)return;
                    if(candidate.backdropUrl){setMovie(candidate);return;}
                } catch {if(controller.signal.aborted)return;}
            }
            try{
                const movies=await getPopularMovies(controller.signal);
                if(!controller.signal.aborted)setMovie(movies.find(item=>item.backdropUrl)||null);
            } catch { /* The static hero remains available. */ }
        }
        load();
        return()=>controller.abort();
    },[]);
    return <section className="hero" aria-labelledby="hero-title">
        <HeroBackground imageUrl={movie?.backdropUrl}/>
        <div className="hero__inner">
            <HeroContent/>
            <HeroFilmLabel title={movie?.title} movieId={movie?.id}/>
        </div>
    </section>;
}
