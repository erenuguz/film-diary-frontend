import {useContext, useId, useState} from 'react';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';
import {WatchlistContext} from '@/features/watchlist/WatchlistContext';
import {WatchedContext} from '../../WatchedContext';
import './WatchedButton.css';

export default function WatchedButton({mediaType, tmdbId}) {
    const {user, status, queueAction} = useContext(AuthContext);
    const watched = useContext(WatchedContext);
    const watchlist = useContext(WatchlistContext);
    const [error, setError] = useState('');
    const errorId = useId();
    const marked = watched.hasItem(mediaType, tmdbId);
    const pending = watched.isPending(mediaType, tmdbId);
    const canToggle = watched.status === 'ready'
        && watchlist.status !== 'loading'
        && !watchlist.isPending(mediaType, tmdbId);

    async function toggle() {
        if (!canToggle) return;
        setError('');

        try {
            const updated = await watched.setItem(mediaType, tmdbId, !marked);
            if (updated && !marked) watchlist.removeFromCache(mediaType, tmdbId);
        } catch (failure) {
            setError(failure.message || 'İzleme durumu güncellenemedi.');
        }
    }

    const feedback = user && (error || (watched.status === 'error' ? 'İzleme durumu yüklenemedi.' : ''));

    return (
        <div className="watched-button">
            <Button
                size="small"
                variant="secondary"
                aria-pressed={marked}
                aria-describedby={feedback ? errorId : undefined}
                aria-busy={pending || undefined}
                popoverTarget={user ? undefined : 'header-login-popover'}
                onClick={user ? toggle : ()=>queueAction('watched',mediaType,tmdbId)}
                disabled={user ? !canToggle : status === 'loading'}
            >
                {marked ? '✓ İzlendi' : 'İzlendi olarak işaretle'}
            </Button>
            {feedback && <span id={errorId} role="alert">{feedback}</span>}
        </div>
    );
}
