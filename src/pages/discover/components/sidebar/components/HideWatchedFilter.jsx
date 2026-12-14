import './HideWatchedFilter.css';

export default function HideWatchedFilter() {
    const note = 'İzleme geçmişi eklendiğinde kullanılabilecek.';

    return (
        <div className="discover-hide-watched">
            <label title={note}><span>İzlediklerimi gizle</span><input type="checkbox" role="switch" disabled aria-describedby="hide-watched-note" /></label>
            <p id="hide-watched-note">{note}</p>
        </div>
    );
}
