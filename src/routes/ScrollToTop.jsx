import {useEffect,useLayoutEffect,useRef} from 'react';
import {useLocation,useNavigationType} from 'react-router';
export default function ScrollToTop() {
    const {pathname,key,hash}=useLocation();
    const navigation=useNavigationType();
    const positions=useRef(new Map()),previousPath=useRef(null);
    useEffect(()=>{const previous=history.scrollRestoration;history.scrollRestoration='manual';return()=>{history.scrollRestoration=previous;};},[]);
    useLayoutEffect(()=>{
        const savedPositions = positions.current;
        const changed=previousPath.current!==pathname;
        previousPath.current=pathname;
        let observer,timer,frame;
        function stop(){observer?.disconnect();clearTimeout(timer);cancelAnimationFrame(frame);}
        if(!hash&&navigation==='POP'&&savedPositions.has(key)){
            const y=savedPositions.get(key);
            function restore(){window.scrollTo(0,y);if(document.documentElement.scrollHeight-window.innerHeight>=y)stop();}
            observer=new ResizeObserver(restore);observer.observe(document.body);
            frame=requestAnimationFrame(restore);timer=setTimeout(stop,1500);
            window.addEventListener('wheel',stop,{once:true,passive:true});window.addEventListener('touchstart',stop,{once:true,passive:true});
        }else if(!hash&&changed)window.scrollTo(0,0);
        return()=>{savedPositions.set(key,window.scrollY);if(savedPositions.size>100)savedPositions.delete(savedPositions.keys().next().value);stop();window.removeEventListener('wheel',stop);window.removeEventListener('touchstart',stop);};
    },[pathname,key,hash,navigation]);
    return null;
}
