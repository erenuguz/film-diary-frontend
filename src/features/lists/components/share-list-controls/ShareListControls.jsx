import {useEffect, useRef, useState} from 'react';
import Button from '@/components/ui/button/Button';
import InlineConfirmation from '@/components/ui/inline-confirmation/InlineConfirmation';
import Input from '@/components/ui/input/Input';
import {getListShare, setListShare} from '../../api/listsApi';
import './ShareListControls.css';

export default function ShareListControls({listId}) {
    const [hasOpened, setHasOpened] = useState(false);
    const [shareId, setShareId] = useState(undefined);
    const [confirming, setConfirming] = useState(false);
    const [pending, setPending] = useState(false);
    const [feedback, setFeedback] = useState('');
    const [error, setError] = useState('');
    const [attempt, setAttempt] = useState(0);
    const lifecycle = useRef(null);

    useEffect(() => {
        if (!hasOpened) return;

        const controller = new AbortController();
        const {signal} = controller;
        lifecycle.current = controller;
        getListShare(listId, signal).then(
            (result) => { if (!signal.aborted) setShareId(result.shareId); },
            () => { if (!signal.aborted) setError('Paylaşım durumu yüklenemedi.'); },
        );
        return () => controller.abort();
    }, [listId, attempt, hasOpened]);

    async function change(enabled) {
        if (pending || !lifecycle.current) return;
        const {signal} = lifecycle.current;
        setPending(true);
        setError('');
        setFeedback('');
        try {
            const updated = await setListShare(listId, enabled, signal);
            if (signal.aborted) return;
            setShareId(updated);
            setConfirming(false);
            setFeedback(enabled ? 'Paylaşım bağlantısı hazır.' : 'Paylaşım kapatıldı.');
        } catch (failure) {
            if (!signal.aborted) setError(failure.message);
        } finally {
            if (!signal.aborted) setPending(false);
        }
    }

    const url = shareId ? `${window.location.origin}/listeler/${shareId}` : '';

    async function copy() {
        setError('');
        try {
            await navigator.clipboard.writeText(url);
            setFeedback('Bağlantı kopyalandı.');
        } catch {
            setError('Bağlantıyı alandaki metinden kopyalayabilirsin.');
        }
    }

    return (
        <details className="list-share" onToggle={(event) => { if (event.currentTarget.open) setHasOpened(true); }}>
            <summary>Paylaşım</summary>
            <div className="list-share__body">
                {shareId === undefined && (error
                    ? <Button size="small" variant="secondary" onClick={() => {
                        setError('');
                        setAttempt((value) => value + 1);
                    }}>Tekrar dene</Button>
                    : <p role="status">Paylaşım durumu yükleniyor…</p>)}
                {shareId === null && !confirming && (
                    <Button size="small" variant="secondary" onClick={() => setConfirming(true)}>Listeyi paylaş</Button>
                )}
                {confirming && (
                    <InlineConfirmation pending={pending} confirmLabel={shareId ? 'Paylaşımı kapat' : 'Bağlantı oluştur'}
                        onConfirm={() => change(!shareId)} onCancel={() => setConfirming(false)}>
                        {shareId ? 'Mevcut bağlantı geçersiz kılınsın mı?' : 'Bağlantıya sahip herkes bu listeyi görebilir.'}
                    </InlineConfirmation>
                )}
                {shareId && !confirming && (
                    <div className="list-share__actions">
                        <Input aria-label="Liste paylaşım bağlantısı" readOnly value={url} />
                        <Button size="small" variant="secondary" onClick={copy}>Kopyala</Button>
                        <Button size="small" variant="ghost" onClick={() => setConfirming(true)}>Paylaşımı kapat</Button>
                    </div>
                )}
                {feedback && <p role="status">{feedback}</p>}
                {error && <p role="alert">{error}</p>}
            </div>
        </details>
    );
}
