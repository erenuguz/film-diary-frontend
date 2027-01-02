import {useContext, useId, useState} from 'react';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';
import {ratingKey, RatingsContext} from '../../RatingsContext';
import './PersonalRatingPanel.css';

const scores = Array.from({length: 10}, (_, index) => index + 1);

function RatingForm({score, onSave}) {
    const fieldId = useId();
    const [selected, setSelected] = useState(score ?? '');
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');

    async function save(next) {
        if (pending) return;
        setPending(true);
        setError('');
        try {
            await onSave(next);
        } catch (failure) {
            setError(failure.message);
        } finally {
            setPending(false);
        }
    }

    return (
        <form className="personal-rating__form" aria-busy={pending} onSubmit={(event) => {
            event.preventDefault();
            if (selected !== '' && selected !== score) save(selected);
        }}>
            <p className="detail-rating personal-rating__value" role="status">
                {score === undefined ? 'Bu içeriğe henüz puan vermedin.' : (
                    <span><strong>{score}</strong> / 10</span>
                )}
            </p>
            <div className="personal-rating__actions">
                <label htmlFor={fieldId}>
                    <span>Puan seç</span>
                    <select id={fieldId} value={selected} disabled={pending}
                        onChange={(event) => setSelected(event.target.value === '' ? '' : Number(event.target.value))}>
                        <option value="" disabled>1–10</option>
                        {scores.map((value) => <option key={value} value={value}>{value}</option>)}
                    </select>
                </label>
                <Button type="submit" variant="secondary" size="small"
                    disabled={pending || selected === '' || selected === score}>
                    Kaydet
                </Button>
            </div>
            {score !== undefined && (
                <Button className="personal-rating__remove" variant="ghost" size="small"
                    disabled={pending} onClick={() => save(null)}>
                    Puanı kaldır
                </Button>
            )}
            {error && <p role="alert">{error}</p>}
        </form>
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
                <RatingForm key={`${user.id}:${key}:${score}`} score={score}
                    onSave={(value) => ratings.save(mediaType, tmdbId, value)} />
            )}
        </section>
    );
}
