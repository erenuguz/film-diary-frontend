import Button from '@/components/ui/button/Button';
import heroData from '@/pages/home/sections/hero/data/heroData';
import './HeroActions.css';

export default function HeroActions() {
    const {discover, register} = heroData.actions;

    return (
        <div className="hero-actions">
            <Button href={discover.href}>
                <svg className="hero-actions__play" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 2.5 13 8 4 13.5Z" fill="currentColor" />
                </svg>
                {discover.label}
            </Button>

            <Button href={register.href} variant="secondary">
                {register.label}
            </Button>
        </div>
    );
}
