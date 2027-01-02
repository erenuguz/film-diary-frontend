import {useState} from 'react';
import ProfilePageLayout from '@/components/layout/profile-page/ProfilePageLayout';
import Button from '@/components/ui/button/Button';
import ModerationHistory from './components/history/ModerationHistory';
import ModerationQueue from './components/queue/ModerationQueue';
import './ModerationPage.css';

export default function ModerationPage() {
    const [view, setView] = useState('queue');
    const [reviewPending, setReviewPending] = useState(false);

    return (
        <ProfilePageLayout guestTitle="Yorum bildirimleri" guestMessage="Yetkili hesabınla giriş yap.">
            <div className="moderation-page">
                <h1>Yorum bildirimleri</h1>
                <div className="moderation-page__actions" role="group" aria-label="Bildirim görünümü">
                    <Button size="small" variant={view === 'queue' ? 'primary' : 'secondary'}
                        aria-pressed={view === 'queue'} onClick={() => setView('queue')}>Açık bildirimler</Button>
                    <Button size="small" variant={view === 'history' ? 'primary' : 'secondary'}
                        aria-pressed={view === 'history'} onClick={() => setView('history')} disabled={reviewPending}>
                        Karar geçmişi
                    </Button>
                </div>
                {view === 'history' ? <ModerationHistory /> : <ModerationQueue onPendingChange={setReviewPending} />}
            </div>
        </ProfilePageLayout>
    );
}
