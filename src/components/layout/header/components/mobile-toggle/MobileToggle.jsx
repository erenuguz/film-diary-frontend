import Button from '@/components/ui/button/Button';
import './MobileToggle.css';

export default function MobileToggle({isOpen = false, onClick, buttonRef}) {
    return (
        <Button
            variant="ghost"
            className="header-toggle"
            onClick={onClick}
            aria-label={isOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={isOpen}
            ref={buttonRef}
            aria-controls={isOpen ? 'header-mobile-panel' : undefined}
        >
            <span aria-hidden="true">{isOpen ? '✕' : '☰'}</span>
        </Button>
    );
}
