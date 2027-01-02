import {useEffect, useState} from 'react';
import Button from '@/components/ui/button/Button';
import {getModerationHistory} from '@/features/comments/api/commentsApi';
import {reportReasons} from '@/features/comments/data/reportReasons';
import ReportedText from '../reported-text/ReportedText';

const dateFormat = new Intl.DateTimeFormat('tr-TR', {dateStyle: 'medium', timeStyle: 'short'});

export default function ModerationHistory() {
    const [history, setHistory] = useState({items: [], nextCursor: null});
    const [request, setRequest] = useState({before: null});
    const [completed, setCompleted] = useState(null);
    const [error, setError] = useState(null);
    const loading = completed !== request;

    useEffect(() => {
        const controller = new AbortController();
        getModerationHistory(request.before, controller.signal).then(
            (page) => {
                if (controller.signal.aborted) return;
                setHistory((previous) => ({
                    items: request.before ? [...previous.items, ...page.items] : page.items,
                    nextCursor: page.nextCursor,
                }));
                setError(null);
                setCompleted(request);
            },
            (failure) => {
                if (controller.signal.aborted) return;
                setError(failure);
                setCompleted(request);
            },
        );
        return () => controller.abort();
    }, [request]);

    return (
        <section className="moderation-page" aria-labelledby="moderation-history-title">
            <h2 id="moderation-history-title">Karar geçmişi</h2>
            {!loading && !error && history.items.length === 0 && <p>Henüz kayıtlı karar yok.</p>}
            {history.items.length > 0 && (
                <ul className="moderation-page__queue">
                    {history.items.map((decision) => (
                        <li key={decision.id} className="moderation-page__report">
                            <strong>{decision.action === 'REMOVED' ? 'Yorum kaldırıldı' : 'Bildirim kapatıldı'}</strong>
                            <p>{decision.contentTitle} · @{decision.username}</p>
                            <ReportedText reportedBody={decision.reportedBody} body={decision.body}
                                bodyLabel="Karar sırasındaki metin" />
                            <p>{decision.count} bildirim · {decision.reasons.map((reason) => reportReasons[reason]).join(', ')}</p>
                            <p>@{decision.moderator} · <time dateTime={decision.decidedAt}>{dateFormat.format(new Date(decision.decidedAt))}</time></p>
                            {decision.note && <p>Karar notu · {decision.note}</p>}
                        </li>
                    ))}
                </ul>
            )}
            {loading && <p role="status">Kararlar yükleniyor…</p>}
            {!loading && error?.status === 403 && <p role="alert">Bu sayfaya erişim yetkin yok.</p>}
            {!loading && error && error.status !== 403 && (
                <div>
                    <p role="alert">Kararlar yüklenemedi.</p>
                    <Button size="small" variant="secondary" onClick={() => setRequest({...request})}>Tekrar dene</Button>
                </div>
            )}
            {!loading && !error && history.nextCursor && (
                <div>
                    <Button size="small" variant="secondary" onClick={() => setRequest({before: history.nextCursor})}>
                        Daha eski kararlar
                    </Button>
                </div>
            )}
        </section>
    );
}
