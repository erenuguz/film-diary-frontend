import HeroActions from './components/hero-actions/HeroActions';
import HeroDescription from './components/hero-description/HeroDescription';
import HeroHeading from './components/hero-heading/HeroHeading';
import heroData from '../../data/heroData';
import './HeroContent.css';

export default function HeroContent() {
    const {eyebrow, titleLines, description} = heroData;

    return (
        <div className="hero-content">
            <HeroHeading eyebrow={eyebrow} titleLines={titleLines} />
            <HeroDescription>{description}</HeroDescription>
            <HeroActions />
        </div>
    );
}
