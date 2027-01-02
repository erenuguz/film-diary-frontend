import {useEffect, useState} from 'react';
import {Link} from 'react-router';
import ProfilePageLayout from '@/components/layout/profile-page/ProfilePageLayout';
import Button from '@/components/ui/button/Button';
import InlineConfirmation from '@/components/ui/inline-confirmation/InlineConfirmation';
import {getOpenReports, resolveReport} from '@/features/comments/api/commentsApi';
import {reportReasons} from '@/features/comments/data/reportReasons';
import {commentHref} from '@/features/comments/utils/commentLinks';
import './ModerationPage.css';

function ModerationQueue() {
    const [queue, setQueue] = useState(null);
    const [attempt, setAttempt] = useState(0);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [confirming, setConfirming] = useState(null);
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
        setError('');
        setNotice('');
        try {
            await resolveReport(id, remove, signal);
            if (signal.aborted) return;
            setConfirming(null);
            setNotice(remove ? 'Yorum kaldırıldı.' : 'Bildirim kapatıldı.');
            reload();
        } catch (failure) {
            if (!signal.aborted) setError(failure.message);
        } finally {
            if (!signal.aborted) setPending(false);
        }
    }

    return (
        <section className="moderation-page" aria-labelledby="moderation-title">
            <h1 id="moderation-title">Yorum bildirimleri</h1>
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
                            <p>{report.body}</p>
                            <p>{report.count} bildirim · {report.reasons.map((reason) => reportReasons[reason]).join(', ')}</p>
                            {confirming === report.id ? (
                                <InlineConfirmation confirmLabel="Yorumu kaldır" pending={pending}
                                    onConfirm={() => resolve(report.id, true)} onCancel={() => setConfirming(null)}>
                                    Bu yorum içerik sayfasından kaldırılsın mı?
                                </InlineConfirmation>
                            ) : (
                                <div className="moderation-page__actions">
                                    <Button size="small" variant="secondary" disabled={pending}
                                        onClick={() => resolve(report.id, false)}>Bildirimi kapat</Button>
                                    <Button size="small" disabled={pending} onClick={() => setConfirming(report.id)}>
                                        Yorumu kaldır
                                    </Button>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default function ModerationPage() {
    return (
        <ProfilePageLayout guestTitle="Yorum bildirimleri" guestMessage="Yetkili hesabınla giriş yap.">
            <ModerationQueue />
        </ProfilePageLayout>
    );
}
