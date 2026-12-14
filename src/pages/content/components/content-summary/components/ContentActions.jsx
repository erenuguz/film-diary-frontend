import Button from '@/components/ui/button/Button';
import './ContentActions.css';

export default function ContentActions() {
    return (
        <div className="content-actions">
            <Button disabled>Fragmanı izle</Button>
            <Button variant="secondary" disabled>İzleme listeme ekle</Button>
            <Button variant="secondary" disabled>Favorile</Button>
            <Button variant="secondary" disabled>Paylaş</Button>
        </div>
    );
}
