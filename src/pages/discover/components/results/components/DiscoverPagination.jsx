import Button from '@/components/ui/button/Button';
import './DiscoverPagination.css';

export default function DiscoverPagination({
    page,
    totalPages,
    loading,
    onPageChange,
}) {
    return (
        <nav className="discover-pagination" aria-label="İçerik sayfaları">
            <Button
                variant="secondary"
                disabled={loading || page <= 1}
                onClick={() => onPageChange(page - 1)}
            >
                Önceki
            </Button>

            <Button
                variant="secondary"
                disabled={loading || page >= totalPages}
                onClick={() => onPageChange(page + 1)}
            >
                Sonraki
            </Button>
        </nav>
    );
}
