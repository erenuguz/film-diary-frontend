import {Link} from 'react-router';
import './CardHoverActions.css';

export default function CardHoverActions({href, title, listed, onListToggle}) {
    return (
        <div className="content-card-hover-actions">
            <button type="button" aria-label={`${title} liste seçimi`} title="Bu tarayıcıya kaydedilir" aria-pressed={listed} onClick={onListToggle}>
                {listed ? '✓ Listende' : '+ Listene ekle'}
            </button>
            <Link to={href} aria-label={`${title} detaylarını aç`}>Detay</Link>
        </div>
    );
}
