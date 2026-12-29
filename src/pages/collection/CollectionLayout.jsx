import {useContext} from 'react';
import {Outlet} from 'react-router';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';
import CollectionHeader from './components/collection-header/CollectionHeader';
import './CollectionLayout.css';

export default function CollectionLayout() {
    const {user, status} = useContext(AuthContext);

    return (
        <div className="collection-layout">
            {status === 'loading' && <p role="status">Oturum kontrol ediliyor…</p>}
            {status === 'error' && <p role="alert">Oturum bilgisi alınamadı.</p>}
            {status === 'ready' && !user && (
                <div className="collection-layout__guest">
                    <h1>Koleksiyonum</h1>
                    <p>Koleksiyonunu görmek için giriş yap.</p>
                    <Button popoverTarget="header-login-popover">Giriş Yap</Button>
                </div>
            )}
            {user && (
                <>
                    <CollectionHeader displayName={user.displayName} />
                    <div className="collection-layout__content">
                        <Outlet />
                    </div>
                </>
            )}
        </div>
    );
}
