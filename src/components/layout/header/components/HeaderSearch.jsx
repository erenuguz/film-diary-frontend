import Input from '@/components/ui/input/Input';
import './HeaderSearch.css';

export default function HeaderSearch({autoFocus = false}) {
    return (
        <div className="header-search" role="search">
            <Input
                type="search"
                name="search"
                autoFocus={autoFocus}
                placeholder="Film veya dizi ara..."
                aria-label="Film veya dizi ara"
            />
        </div>
    );
}
