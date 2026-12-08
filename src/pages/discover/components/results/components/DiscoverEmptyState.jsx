import Button from '@/components/ui/button/Button';
import EmptyState from '@/components/ui/empty-state/EmptyState';

export default function DiscoverEmptyState({onClear, canClear}) {
    return (
        <EmptyState
            title="Sonuç bulunamadı"
            description="Aramanı veya filtrelerini değiştirerek tekrar deneyebilirsin."
            icon={
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    focusable="false"
                >
                    <circle cx="10.5" cy="10.5" r="6.5" />
                    <path d="m16 16 4.5 4.5" />
                    <path d="m8.5 8.5 4 4m0-4-4 4" />
                </svg>
            }
        >
            <Button onClick={onClear} disabled={!canClear}>
                Arama ve filtreleri temizle
            </Button>
        </EmptyState>
    );
}
