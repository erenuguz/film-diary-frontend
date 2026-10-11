import Button from '@/components/ui/button/Button';
import heroData from '../data/heroData';
import './HeroActions.css';

export default function HeroActions() {
    const {discover, register} = heroData.actions;

    return (
        <div className="hero-actions">
            <Button href={discover.href}>{discover.label}</Button>

            <Button href={register.href} variant="secondary">
                {register.label}
            </Button>
        </div>
    );
}
