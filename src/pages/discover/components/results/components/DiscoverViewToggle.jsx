import './DiscoverViewToggle.css';

export default function DiscoverViewToggle({value, onChange}) {
    return (
        <div className="discover-view-toggle" role="group" aria-label="Sonuç görünümü">
            <button type="button" aria-label="Izgara görünümü" aria-pressed={value === 'grid'} onClick={() => onChange('grid')}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></svg>
            </button>
            <button type="button" aria-label="Liste görünümü" aria-pressed={value === 'list'} onClick={() => onChange('list')}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" strokeLinecap="round" /></svg>
            </button>
        </div>
    );
}
