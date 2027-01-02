import {useId} from 'react';
import './HideWatchedFilter.css';

const unavailable = {
    guest: 'İzlediklerini gizlemek için giriş yap.',
    loading: 'İzleme geçmişi yükleniyor.',
    error: 'İzleme geçmişi yüklenemedi.',
};

export default function HideWatchedFilter({checked, onChange, searching, watchedStatus}) {
    const noteId = useId();
    const note = searching ? 'Arama sırasında filtreler duraklatıldı.' : unavailable[watchedStatus];

    return (
        <div className="discover-hide-watched">
            <label title={note}>
                <span>İzlediklerimi gizle</span>
                <input
                    type="checkbox"
                    role="switch"
                    checked={checked}
                    disabled={Boolean(note)}
                    aria-describedby={note ? noteId : undefined}
                    onChange={(event) => onChange(event.target.checked)}
                />
            </label>
            {note && <p id={noteId}>{note}</p>}
        </div>
    );
}
