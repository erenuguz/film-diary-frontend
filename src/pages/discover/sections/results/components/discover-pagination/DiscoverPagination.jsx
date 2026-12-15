import './DiscoverPagination.css';

export default function DiscoverPagination({
    page,
    totalPages,
    loading,
    onPageChange,
}) {
    return (
        <nav className="discover-pagination" aria-label="İçerik sayfaları">
            <span className="discover-pagination__info" aria-live="polite">
                Sayfa {page}
            </span>
            <div className="discover-pagination__actions">
                <button
                    type="button"
                    disabled={loading || page <= 1}
                    onClick={() => onPageChange(page - 1)}
                >
                    Önceki
                </button>
                <button
                    type="button"
                    disabled={loading || page >= totalPages}
                    onClick={() => onPageChange(page + 1)}
                >
                    Sonraki
                </button>
            </div>
        </nav>
    );
}
