import './BrandMark.css';

export default function BrandMark() {
    return (
        <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M6 22C3 12 9 4 26 4c1 15-5 24-16 22" className="brand-mark__leaf" fill="currentColor" />
            <path d="M6 22C3 12 9 4 26 4c1 15-5 24-16 22M4 29 23 9" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="9" y="8" width="14" height="15" rx="4" transform="rotate(12 16 16)" stroke="currentColor" />
            <circle cx="14" cy="12" r="1.5" fill="currentColor" />
            <circle cx="19" cy="13" r="1.5" fill="currentColor" />
            <circle cx="13" cy="18" r="1.5" fill="currentColor" />
            <circle cx="18" cy="19" r="1.5" fill="currentColor" />
        </svg>
    );
}
