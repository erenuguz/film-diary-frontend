import {useId} from 'react';
import Input from '@/components/ui/input/Input';
import './SearchFilter.css';

export default function SearchFilter({value, onChange}) {
    const inputId = useId();

    return (
        <div className="discover-search">
            <label htmlFor={inputId} className="discover-search__label">
                İçerik Ara
            </label>

            <Input
                id={inputId}
                type="search"
                name="discover-search"
                placeholder="İçerik adı..."
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
}
