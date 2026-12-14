import SidebarPanel from './SidebarPanel';
import './WatchProvidersPreview.css';

export default function WatchProvidersPreview() {
    return (
        <SidebarPanel id="content-watch-title" title="Nerede izlenir?" preview>
            <div className="detail-watch-preview">
                <p>Türkiye</p>
                <ul aria-label="Örnek izleme seçenekleri">
                    <li>Abonelik</li><li>Kirala</li><li>Satın al</li>
                </ul>
                <div className="detail-watch-preview__empty">
                    <strong>Platform bilgisi önizlemesi</strong>
                    <p>Mevcut izleme seçenekleri bu alanda gösterilecek.</p>
                </div>
            </div>
        </SidebarPanel>
    );
}
