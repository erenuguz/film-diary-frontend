import HeroBackground from './components/hero-background/HeroBackground';
import HeroOverlays from './components/hero-overlays/HeroOverlays';

export default function HeroVisual({url, atmosphereEnabled}) {
    return (
        <>
            {url && <HeroBackground url={url} atmosphereEnabled={atmosphereEnabled} />}
            <HeroOverlays />
        </>
    );
}
