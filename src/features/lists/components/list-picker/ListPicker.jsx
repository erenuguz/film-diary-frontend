import {useContext, useId, useRef, useState} from 'react';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';
import {WatchlistContext} from '@/features/watchlist/WatchlistContext';
import {ListsContext} from '../../ListsContext';
import {isSameListItem} from '../../data/listItem';
import ListEditor from '../list-editor/ListEditor';
import './ListPicker.css';

export default function ListPicker({mediaType, tmdbId, posterUrl, variant, className, menuTrigger}) {
    const {user, status} = useContext(AuthContext);
    const watchlist = useContext(WatchlistContext);
    const {lists, status: listsStatus, retry, createList, setListItem, isItemPending} = useContext(ListsContext);
    const [editing, setEditing] = useState(false);
    const [error, setError] = useState('');
    const pickerId = useId();
    const triggerRef = useRef(null);
    const pickerRef = useRef(null);

    if (!user) {
        return (
            <Button
                size="small"
                variant={variant}
                className={className}
                aria-label={menuTrigger?.label}
                popoverTarget="header-login-popover"
                disabled={status === 'loading'}
            >
                {menuTrigger?.icon ?? 'Listeye ekle'}
            </Button>
        );
    }

    const item = {mediaType, tmdbId: Number(tmdbId), posterUrl: posterUrl ?? null};
    const inWatchlist = watchlist.hasItem(mediaType, item.tmdbId);
    const pending = watchlist.isPending(mediaType, item.tmdbId);
    const memberships = new Set(lists.filter((list) =>
        list.items.some((entry) => isSameListItem(entry, item)),
    ).map((list) => list.id));

    const isListed = inWatchlist || memberships.size > 0;

    async function toggleWatchlist(included) {
        setError('');

        try {
            await watchlist.setItem(mediaType, item.tmdbId, included);
        } catch {
            setError('İzleme listesi güncellenemedi. Tekrar dene.');
        }
    }

    async function toggleList(id, included) {
        setError('');

        try {
            await setListItem(id, item, included);
        } catch (failure) {
            setError(failure.message);
        }
    }

    function positionPicker(event) {
        const anchor = event.currentTarget.getBoundingClientRect();
        const picker = pickerRef.current;
        const spaceBelow = window.innerHeight - anchor.bottom;
        const openAbove = spaceBelow < 220 && anchor.top > spaceBelow;
        const availableSpace = openAbove ? anchor.top : spaceBelow;

        picker.dataset.placement = openAbove ? 'above' : 'below';
        picker.style.setProperty('--list-picker-x', `${anchor.left + anchor.width / 2}px`);
        picker.style.setProperty('--list-picker-edge', `${openAbove ? window.innerHeight - anchor.top : anchor.bottom}px`);
        picker.style.setProperty('--list-picker-space', `${availableSpace}px`);
        setError('');
    }

    function openEditor() {
        pickerRef.current.hidePopover();
        setEditing(true);
    }

    const canToggleWatchlist = watchlist.status === 'ready' && !pending;
    const customLists = (
        <div className="list-picker__lists">
            <div className="list-picker__custom">
                {lists.map((list) => (
                    <label key={list.id} className="list-picker__option">
                        <input
                            type="checkbox"
                            checked={memberships.has(list.id)}
                            disabled={isItemPending(list.id, item)}
                            onChange={(event) => toggleList(list.id, event.target.checked)}
                        />
                        {list.name}
                    </label>
                ))}
            </div>
            {listsStatus === 'loading' && <p role="status">Listeler yükleniyor…</p>}
            {listsStatus === 'error' && (
                <>
                    <p role="alert">Özel listeler yüklenemedi.</p>
                    <Button size="small" variant="secondary" onClick={retry}>Tekrar Dene</Button>
                </>
            )}
            <Button size="small" variant="secondary" onClick={openEditor} disabled={listsStatus !== 'ready'}>+ Yeni liste</Button>
        </div>
    );

    return (
        <>
            <Button
                ref={triggerRef}
                size="small"
                variant={variant}
                className={className}
                popoverTarget={pickerId}
                aria-label={menuTrigger?.label}
                aria-controls={pickerId}
                onClick={positionPicker}
            >
                {menuTrigger?.icon ?? (isListed ? '✓ Listelerde' : 'Listeye ekle')}
            </Button>
            <div
                ref={pickerRef}
                id={pickerId}
                className="list-picker"
                popover="auto"
                role="group"
                aria-label="İçeriğin listeleri"
            >
                {menuTrigger ? (
                    <button
                        type="button"
                        className="list-picker__menu-row"
                        disabled={!canToggleWatchlist}
                        onClick={() => toggleWatchlist(!inWatchlist)}
                    >
                        {inWatchlist ? 'İzleme listesinden çıkar' : 'İzleme listesine ekle'}
                    </button>
                ) : (
                    <label className="list-picker__option">
                        <input
                            type="checkbox"
                            checked={inWatchlist}
                            disabled={!canToggleWatchlist}
                            onChange={(event) => toggleWatchlist(event.target.checked)}
                        />
                        İzleme Listem
                    </label>
                )}
                {watchlist.status === 'error' && <p role="status">İzleme listesi yüklenemedi.</p>}
                {menuTrigger ? (
                    <details className="list-picker__details">
                        <summary className="list-picker__menu-row">Listelere ekle</summary>
                        {customLists}
                    </details>
                ) : customLists}
                {error && <p role="alert">{error}</p>}
            </div>
            {editing && (
                <ListEditor
                    submitLabel="Oluştur ve ekle"
                    onClose={() => {
                        setEditing(false);
                        triggerRef.current?.focus();
                    }}
                    onSave={async (fields) => {
                        await createList(fields, item);
                        setEditing(false);
                        triggerRef.current?.focus();
                    }}
                />
            )}
        </>
    );
}
