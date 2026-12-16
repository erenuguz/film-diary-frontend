import WatchProviderList from '@/features/catalog/components/watch-provider-list/WatchProviderList';
import SidebarPanel from '../sidebar-panel/SidebarPanel';
import './WatchProviders.css';

export default function WatchProviders({providers, failed, loading}) {
    return (
        <SidebarPanel id="content-watch-title" title="Nerede izlenir?">
            <div className="detail-watch-preview">
                <p>Türkiye · Abonelik</p>
                {providers.length > 0 ? (
                    <WatchProviderList providers={providers} />
                ) : (
                    <p className="detail-watch-preview__empty" role="status">
                        {loading ? 'Platformlar yükleniyor…' : failed
                            ? 'Platform bilgileri şu anda alınamıyor.'
                            : 'Türkiye için abonelik bilgisi bulunamadı.'}
                    </p>
                )}
            </div>
        </SidebarPanel>
    );
}
