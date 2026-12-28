import Input from '@/components/ui/input/Input';
import '../../HeaderSearch.css';

export default function HeaderSearchPreview() {
    return (
        <div className="header-search">
            <svg
                className="header-search__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                aria-hidden="true"
            >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4.5 4.5" />
            </svg>

            <Input
                type="search"
                placeholder="Film veya dizi ara..."
                aria-label="Film veya dizi ara"
                readOnly
            />
        </div>
    );
}
