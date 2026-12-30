import Input from '@/components/ui/input/Input';
import './DiscoverSearch.css';

export default function DiscoverSearch({value, onChange}) {
    return (
        <div className="discover-search-field" role="search">
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
            >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4.5 4.5" />
            </svg>
            <Input
                type="search"
                maxLength={150}
                name="discover-search"
                aria-label="Keşfet içinde film veya dizi ara"
                placeholder="Film ya da dizi ara..."
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
}
