import {useEffect, useId, useRef, useState} from 'react';
import Button from '@/components/ui/button/Button';
import {reportComment} from '../../api/commentsApi';
import {reportReasons} from '../../data/reportReasons';
import './CommentReport.css';

export default function CommentReport({id}) {
    const fieldId = useId();
    const request = useRef(null);
    const [open, setOpen] = useState(false);
    const [sent, setSent] = useState(false);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');
    useEffect(() => () => request.current?.abort(), []);

    async function send(event) {
        event.preventDefault();
        if (request.current) return;
        const controller = new AbortController();
        request.current = controller;
        const reason = new FormData(event.currentTarget).get('reason');
        setPending(true);
        setError('');
        try {
            await reportComment(id, reason, controller.signal);
            if (!controller.signal.aborted) setSent(true);
        } catch (failure) {
            if (!controller.signal.aborted) setError(failure.message);
        } finally {
            request.current = null;
            if (!controller.signal.aborted) setPending(false);
        }
    }

    if (sent) return <span role="status">Yorum bildirildi.</span>;
    if (!open) return <Button size="small" variant="ghost" onClick={() => setOpen(true)}>Bildir</Button>;

    return (
        <form className="comment-report" onSubmit={send}>
            <label htmlFor={fieldId}>Bildirim nedeni</label>
            <select id={fieldId} name="reason" disabled={pending}>
                {Object.entries(reportReasons).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            <Button size="small" variant="secondary" disabled={pending} onClick={() => setOpen(false)}>Vazgeç</Button>
            <Button size="small" type="submit" disabled={pending}>Bildirimi gönder</Button>
            {error && <span role="alert">{error}</span>}
        </form>
    );
}
