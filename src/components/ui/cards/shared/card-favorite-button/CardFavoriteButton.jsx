import {useContext, useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import Button from '@/components/ui/button/Button';
import {FavoritesContext} from '@/features/favorites/FavoritesContext';
import './CardFavoriteButton.css';

export default function CardFavoriteButton({title, className = '', mediaType, tmdbId, variant = 'ghost', size}) {
    const {queueAction}=useContext(AuthContext);
    const {status, isFavorite, setFavorite} = useContext(FavoritesContext);
    const [isUpdating, setIsUpdating] = useState(false);
    const [error, setError] = useState('');
    const favorite = isFavorite(mediaType, tmdbId);
    const canToggle = status === 'ready' && !isUpdating;

    async function handleClick() {
        if (!canToggle) return;

        setError('');
        setIsUpdating(true);

        try {
            await setFavorite(mediaType, tmdbId, !favorite);
        } catch {
            setError('Favori güncellenemedi. Tekrar dene.');
        } finally {
            setIsUpdating(false);
        }
    }

    return (
        <>
            <Button
                type="button"
                variant={variant}
                size={size}
                className={`card-favorite-button ${className}`}
                aria-label={`${title} favori seçimi`}
                aria-pressed={favorite}
                disabled={!canToggle && status !== 'guest'}
                popoverTarget={status === 'guest' ? 'header-login-popover' : undefined}
                onClick={canToggle ? handleClick : status === 'guest' ? ()=>queueAction('favorite',mediaType,tmdbId) : undefined}
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
                </svg>
            </Button>
            {error && <span className="card-favorite-feedback" role="alert">{error}</span>}
        </>
    );
}