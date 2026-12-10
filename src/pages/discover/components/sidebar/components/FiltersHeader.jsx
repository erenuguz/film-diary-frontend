import './FiltersHeader.css';

export default function FiltersHeader({onClear, canClear}) {
    return (
        <div className="discover-filters-header">
            <h2>Filtreler</h2>
            <button
                type="button"
                onClick={onClear}
                disabled={!canClear}
                aria-label="Filtreleri temizle"
            >
                Filtreleri temizle
            </button>
        </div>
    );
}
