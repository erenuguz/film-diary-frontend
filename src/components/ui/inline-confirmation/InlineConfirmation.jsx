import {useId} from 'react';
import Button from '@/components/ui/button/Button';
import './InlineConfirmation.css';

export default function InlineConfirmation({children, confirmLabel, pending, danger = false, onConfirm, onCancel}) {
    const id = useId();
    return (
        <div className="inline-confirmation" role="group" aria-labelledby={id}>
            <span id={id}>{children}</span>
            <Button size="small" variant="secondary" onClick={onCancel} disabled={pending}>Vazgeç</Button>
            <Button size="small" variant={danger ? "danger" : "primary"} onClick={onConfirm} loading={pending}>{confirmLabel}</Button>
        </div>
    );
}
