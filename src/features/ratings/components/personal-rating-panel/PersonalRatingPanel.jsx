import {useContext, useId, useState} from 'react';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';
import {ratingKey, RatingsContext} from '../../RatingsContext';
import './PersonalRatingPanel.css';

const scores = Array.from({length: 10}, (_, index) => index + 1);

function RatingForm({score, onSave}) {
    const fieldId = useId();
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');
    async function save(next) {
        if (pending || next === score) return;
        setPending(true);
        setError('');
        try {
            await onSave(next);
        } catch (failure) {
            setError(failure.message || 'Puan kaydedilemedi.');
        } finally {
            setPending(false);
        }
    }
    return (
        <div className="personal-rating__form" aria-busy={pending}>
            <p className="detail-rating personal-rating__value" role="status">
                {score === undefined ? 'Bu içeriğe henüz puan vermedin.' : <span><strong>{score}</strong> / 10</span>}
            </p>
            <div className="personal-rating__stars" role="group" aria-label="Yıldızla puan ver">
                {[1,2,3,4,5].map(star => (
                    <div className="personal-rating__star" key={star}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3.1 6.3 7 1-5.1 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-5 7-1Z" fill="none" stroke="currentColor"/></svg>
                        <svg viewBox="0 0 24 24" className="personal-rating__fill" aria-hidden="true" style={{clipPath: `inset(0 ${100-Math.min(2,Math.max(0,(score||0)-(star-1)*2))*50}% 0 0)`}}><path d="m12 2 3.1 6.3 7 1-5.1 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-5 7-1Z" fill="currentColor"/></svg>
                        {[star*2-1,star*2].map(value => <button key={value} type="button" title={value+'/10'} aria-label={value+' / 10 puan'} aria-pressed={score===value} disabled={pending} onClick={()=>save(value)}/>)}
                    </div>
                ))}
            </div>
            <div className="personal-rating__actions">
                <label htmlFor={fieldId}><span>Sayısal puan</span><select id={fieldId} disabled={pending} value={score ?? ''} onChange={event=>save(Number(event.target.value))}><option value="" disabled>1–10</option>{scores.map(value=><option key={value} value={value}>{value}</option>)}</select></label>
                {score !== undefined && <Button className="personal-rating__remove" variant="ghost" size="small" disabled={pending} onClick={()=>save(null)}>Puanı kaldır</Button>}
            </div>
            {error && <p role="alert">{error}</p>}
        </div>
    );
}

export default function PersonalRatingPanel({mediaType, tmdbId}) {
    const {user, status: authStatus} = useContext(AuthContext);
    const ratings = useContext(RatingsContext);
    const key = ratingKey(mediaType, tmdbId);
    const score = ratings.scores?.get(key);

    return (
        <section className="content-rating-panel" aria-labelledby="personal-rating-title">
            <h2 id="personal-rating-title">Senin puanın</h2>
            {(authStatus === 'loading' || ratings.status === 'loading') && <p role="status">Puan yükleniyor…</p>}
            {authStatus !== 'loading' && ratings.status === 'guest' && (
                <Button className="personal-rating__remove" size="small" variant="secondary"
                    popoverTarget="header-login-popover">
                    Puan vermek için giriş yap
                </Button>
            )}
            {ratings.status === 'error' && (
                <>
                    <p role="alert">Puan bilgisi yüklenemedi.</p>
                    <Button size="small" variant="secondary" onClick={ratings.retry}>Tekrar dene</Button>
                </>
            )}
            {ratings.status === 'ready' && (
                <RatingForm key={`${user.id}:${key}`} score={score}
                    onSave={(value) => ratings.save(mediaType, tmdbId, value)} />
            )}
        </section>
    );
}
