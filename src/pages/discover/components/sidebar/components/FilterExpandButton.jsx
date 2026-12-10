import './FilterExpandButton.css';

export default function FilterExpandButton({
    expanded,
    controls,
    onToggle,
    moreLabel = 'Daha fazla göster',
}) {
    return (
        <button
            type="button"
            className="discover-filter-expand"
            aria-expanded={expanded}
            aria-controls={controls}
            onClick={onToggle}
        >
            <span>{expanded ? 'Daha az göster' : moreLabel}</span>

            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
            >
                <path d="m7 10 5 5 5-5" />
            </svg>
        </button>
    );
}
