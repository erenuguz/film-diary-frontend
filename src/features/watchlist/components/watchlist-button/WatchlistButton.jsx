import {useContext, useId, useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import Button from '@/components/ui/button/Button';
import {WatchlistContext} from '../../WatchlistContext';
import './WatchlistButton.css';

export default function WatchlistButton({
    mediaType,
    tmdbId,
    addLabel = 'İzleme listeme ekle',
    removeLabel = 'İzleme listemden çıkar',
    variant,
    className,
}) {
    const watchlist = useContext(WatchlistContext);
    const {queueAction,status}=useContext(AuthContext);
    const [error, setError] = useState('');
    const errorId = useId();
    const listed = watchlist.hasItem(mediaType, tmdbId);
    const pending = watchlist.isPending(mediaType, tmdbId);
    const canToggle = watchlist.status === 'ready' && !pending;

    async function toggle() {
        if (!canToggle) return;
        setError('');

        try {
            await watchlist.setItem(mediaType, tmdbId, !listed);
        } catch {
            setError('İzleme listesi güncellenemedi. Tekrar dene.');
        }
    }

    return (
        <>
            <Button
                size="small"
                variant={variant}
                className={className}
                aria-pressed={listed}
                aria-label={listed ? 'İzleme listesinden çıkar' : 'İzleme listesine ekle'}
                aria-describedby={error ? errorId : undefined}
                aria-busy={pending || undefined}
                onClick={watchlist.status==='guest'?()=>queueAction('watchlist',mediaType,tmdbId):toggle}
                popoverTarget={watchlist.status === 'guest' ? 'header-login-popover' : undefined}
                disabled={status==='loading'||(!canToggle && watchlist.status !== 'guest')}
            >
                {listed ? removeLabel : addLabel}
            </Button>
            {error && (
                <span id={errorId} className="watchlist-button__error" role="alert">{error}</span>
            )}
        </>
    );
}
