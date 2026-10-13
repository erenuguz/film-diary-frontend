import Button from '@/components/ui/button/Button';
import './FilterChip.css';

export default function FilterChip({label, onRemove}) {
    return (
        <span className="filter-chip">
            <span>{label}</span>

            <Button
                variant="ghost"
                className="filter-chip__remove"
                aria-label={`${label} filtresini kaldır`}
                onClick={onRemove}
            >
                <span aria-hidden="true">×</span>
            </Button>
        </span>
    );
}
