import './HideWatchedFilter.css';

export default function HideWatchedFilter() {
    return (
        <div className="discover-hide-watched">
            <label><span>İzlediklerimi gizle</span><input type="checkbox" role="switch" disabled aria-describedby="hide-watched-note" /></label>
            <p id="hide-watched-note">İzleme geçmişi eklendiğinde kullanılabilecek.</p>
        </div>
    );
}
