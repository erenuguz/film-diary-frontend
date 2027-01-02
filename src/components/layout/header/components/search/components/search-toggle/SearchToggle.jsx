import Button from '@/components/ui/button/Button';
import './SearchToggle.css';

export default function SearchToggle({isOpen = false, onClick, buttonRef}) {
    return (
        <Button
            variant="ghost"
            className="header-search-toggle"
            onClick={onClick}
            ref={buttonRef}
            aria-controls={isOpen ? 'header-mobile-search' : undefined}
            aria-label={isOpen ? 'Aramayı kapat' : 'Aramayı aç'}
            aria-expanded={isOpen}
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false"
            >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4.5 4.5" />
            </svg>
        </Button>
    );
}
