import {useEffect, useState} from 'react';
import {useParams} from 'react-router';
import Button from '@/components/ui/button/Button';
import {getSharedList} from '@/features/lists/api/listsApi';
import {useDocumentTitle} from '@/hooks/useDocumentTitle';
import StatusPage from '@/pages/status/StatusPage';
import CollectionMediaPage from '../components/collection-media/CollectionMediaPage';
import '../CollectionLayout.css';
import './SharedListPage.css';

export default function SharedListPage() {
    const {shareId} = useParams();
    const [attempt, setAttempt] = useState(0);
    const [state, setState] = useState(null);
    const current = state?.shareId === shareId && state?.attempt === attempt ? state : null;
    useDocumentTitle(current?.list?.name);

    useEffect(() => {
        const controller = new AbortController();
        const {signal} = controller;
        getSharedList(shareId, signal).then(
            (list) => { if (!signal.aborted) setState({shareId, attempt, list}); },
            (error) => { if (!signal.aborted) setState({shareId, attempt, error}); },
        );
        return () => controller.abort();
    }, [shareId, attempt]);

    if (!current) return <p className="shared-list" role="status">Paylaşılan liste yükleniyor…</p>;
    if (current.error && [400, 404].includes(current.error.status)) {
        return <StatusPage title="Liste bulunamadı" description="Bağlantı geçersiz veya liste paylaşımı kapatılmış." />;
    }
    if (current.error) {
        return (
            <div className="shared-list">
                <p role="alert">Paylaşılan liste yüklenemedi.</p>
                <Button onClick={() => setAttempt((value) => value + 1)}>Tekrar dene</Button>
            </div>
        );
    }

    const {list} = current;
    return (
        <div className="shared-list">
            <CollectionMediaPage key={shareId} entries={list.items} status="ready" title={list.name}
                description={list.description} searchLabel="Listede ara" emptyMessage="Bu listede henüz içerik yok."
                showWatchStatus={false} />
        </div>
    );
}
