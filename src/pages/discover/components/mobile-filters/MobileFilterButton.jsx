import Button from '@/components/ui/button/Button';
import './MobileFilterButton.css';

export default function MobileFilterButton({onClick}) {
    return (
        <div className="discover-mobile-filter-button">
            <Button fullWidth onClick={onClick}>
                Filtrele
            </Button>
        </div>
    );
}
