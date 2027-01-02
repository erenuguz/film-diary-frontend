import {useEffect, useState} from 'react';
import {Link} from 'react-router';
import Button from '@/components/ui/button/Button';
import InlineConfirmation from '@/components/ui/inline-confirmation/InlineConfirmation';
import {getOpenReports, resolveReport} from '@/features/comments/api/commentsApi';
import {reportReasons} from '@/features/comments/data/reportReasons';
import {commentHref} from '@/features/comments/utils/commentLinks';
import ReportedText from '../reported-text/ReportedText';

export default function ModerationQueue({onPendingChange}) {
    const [queue, setQueue] = useState(null);
    const [attempt, setAttempt] = useState(0);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [confirming, setConfirming] = useState(null);
    const [note, setNote] = useState('');
    const [pending, setPending] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        getOpenReports(controller.signal).then(
            (items) => { if (!controller.signal.aborted) setQueue({items, signal: controller.signal}); },
            (failure) => { if (!controller.signal.aborted) setQueue({failure}); },
        );
        return () => controller.abort();
    }, [attempt]);

    function reload() {
        setQueue(null);
        setAttempt((value) => value + 1);
    }

    async function resolve(id, remove) {
        if (pending || !queue?.signal) return;
        const {signal} = queue;
        setPending(true);
        onPendingChange(true);
        setError('');
        setNotice('');
        try {
            await resolveReport(id, remove, signal, note.trim());
            if (signal.aborted) return;
            setConfirming(null);
            setNotice(remove ? 'Yorum kaldırıldı.' : 'Bildirim kapatıldı.');
            reload();
        } catch (failure) {
            if (!signal.aborted) setError(failure.message);
        } finally {
            if (!signal.aborted) setPending(false);
            onPendingChange(false);
        }
    }

    return (
        <section className="moderation-page" aria-labelledby="moderation-title">
            <h2 id="moderation-title">Açık bildirimler</h2>
            {!queue && <p role="status">Bildirimler yükleniyor…</p>}
            {queue?.failure?.status === 403 && <p role="alert">Bu sayfaya erişim yetkin yok.</p>}
            {queue?.failure && queue.failure.status !== 403 && (
                <div><p role="alert">Bildirimler yüklenemedi.</p><Button onClick={reload}>Tekrar dene</Button></div>
            )}
            {notice && <p role="status">{notice}</p>}
            {error && <p role="alert">{error}</p>}
            {queue?.items?.length === 0 && <p>Açık bildirim yok.</p>}
            {queue?.items?.length > 0 && (
                <ul className="moderation-page__queue">
                    {queue.items.map((report) => (
                        <li key={report.id} className="moderation-page__report">
                            <Link to={commentHref(report)}>{report.contentTitle} · @{report.username}</Link>
                            <ReportedText reportedBody={report.reportedBody} body={report.body} />
                            <p>{report.count} bildirim · {report.reasons.map((reason) => reportReasons[reason]).join(', ')}</p>
                            {confirming?.id === report.id ? (
                                <>
                                    <label className="moderation-page__note">
                                        Karar notu (isteğe bağlı)
                                        <textarea maxLength={500} rows={2} disabled={pending}
                                            value={note} onChange={(event) => setNote(event.target.value)} />
                                    </label>
                                    <InlineConfirmation
                                        confirmLabel={confirming.remove ? 'Yorumu kaldır' : 'Bildirimi kapat'}
                                        pending={pending}
                                        onConfirm={() => resolve(report.id, confirming.remove)}
                                        onCancel={() => setConfirming(null)}
                                    >
                                        {confirming.remove ? 'Bu yorum içerik sayfasından kaldırılsın mı?' : 'Bu bildirim kapatılsın mı?'}
                                    </InlineConfirmation>
                                </>
                            ) : (
                                <div className="moderation-page__actions">
                                    <Button size="small" variant="secondary" disabled={pending} onClick={() => {
                                        setNote('');
                                        setConfirming({id: report.id, remove: false});
                                    }}>Bildirimi kapat</Button>
                                    <Button size="small" disabled={pending} onClick={() => {
                                        setNote('');
                                        setConfirming({id: report.id, remove: true});
                                    }}>Yorumu kaldır</Button>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
