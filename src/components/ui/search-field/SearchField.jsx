import Input from '@/components/ui/input/Input';
import './SearchField.css';

export default function SearchField({value, onChange, name, label, placeholder, className = ''}) {
    return (
        <div className={['search-field', className].filter(Boolean).join(' ')} role="search">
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
                name={name}
                aria-label={label}
                placeholder={placeholder}
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
}
