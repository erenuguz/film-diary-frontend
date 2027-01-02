import {useState} from 'react';
import HeroAtmosphere from './components/hero-atmosphere/HeroAtmosphere';
import './HeroBackground.css';

export default function HeroBackground({imageUrl}) {
    const [failed,setFailed]=useState(null);
    return (
        <div className="hero-background" aria-hidden="true">
            {imageUrl && imageUrl !== failed && (
                <>
                    <img className="hero-background__extension" src={imageUrl} alt="" decoding="async" />
                    <img
                        className="hero-background__image"
                        src={imageUrl}
                        alt=""
                        fetchPriority="high"
                        onError={()=>setFailed(imageUrl)}
                        decoding="async"
                    />
                    <HeroAtmosphere />
                </>
            )}
        </div>
    );
}
