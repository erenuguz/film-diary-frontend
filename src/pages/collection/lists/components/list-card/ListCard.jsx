import InlineConfirmation from '@/components/ui/inline-confirmation/InlineConfirmation';
import {Link} from 'react-router';
import Button from '@/components/ui/button/Button';
import './ListCard.css';

export default function ListCard({list, onEdit, onDelete, confirming, onConfirm, onCancel, deleting}) {
    const posters = list.items.filter(({posterUrl}) => posterUrl).slice(0, 4);

    return (
        <li className="list-card">
            <Link className="list-card__link" to={list.id}>
                <div className="list-card__art" data-has-posters={posters.length > 0} aria-hidden="true">
                    {posters.length > 0 ? posters.map(({mediaType, tmdbId, posterUrl}) => (
                        <img key={mediaType + ':' + tmdbId} src={posterUrl} alt="" loading="lazy" />
                    )) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" strokeLinecap="round" />
                        </svg>
                    )}
                </div>
                <div className="list-card__info">
                    <h2>{list.name}</h2>
                    <p>{list.items.length} içerik</p>
                    {list.description && <p>{list.description}</p>}
                </div>
            </Link>
            {confirming ? (
                <div className="list-card__confirmation">
                    <InlineConfirmation danger confirmLabel="Listeyi sil" onConfirm={onConfirm} onCancel={onCancel} pending={deleting}>
                        “{list.name}” listesi silinsin mi?
                    </InlineConfirmation>
                </div>
            ) : <details className="list-card__actions">
                <summary aria-label={list.name + ' liste işlemleri'}>⋯</summary>
                <div>
                    <Button size="small" variant="secondary" onClick={(event) => {
                        event.currentTarget.closest('details').open = false;
                        onEdit(list);
                    }}>Düzenle</Button>
                    <Button size="small" variant="secondary" onClick={onDelete} disabled={deleting}>Sil</Button>
                </div>
            </details>}
        </li>
    );
}
