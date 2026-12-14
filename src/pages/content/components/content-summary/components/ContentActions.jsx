import Button from '@/components/ui/button/Button';
import './ContentActions.css';

export default function ContentActions() {
    return (
        <div className="content-actions">
            <Button size="small" disabled>
                <span aria-hidden="true">▶</span> Fragmanı izle
            </Button>
            <Button size="small" variant="secondary" disabled>
                <span aria-hidden="true">＋</span> İzleme listeme ekle
            </Button>
            <Button size="small" variant="secondary" className="content-actions__icon" aria-label="Favorilere ekle" disabled>
                <span aria-hidden="true">♡</span>
            </Button>
            <Button size="small" variant="secondary" className="content-actions__icon" aria-label="Paylaş" disabled>
                <span aria-hidden="true">↗</span>
            </Button>
        </div>
    );
}
