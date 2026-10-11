import Input from '../../../ui/input/Input';
import './HeaderSearch.css';

export default function HeaderSearch() {
    return (
        <div className="header-search" role="search">
            <Input
                type="search"
                name="search"
                placeholder="Film veya dizi ara..."
                aria-label="Film veya dizi ara"
            />
        </div>
    );
}
