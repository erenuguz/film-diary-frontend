import {Outlet} from 'react-router';
import ProfilePageLayout from '@/components/layout/profile-page/ProfilePageLayout';
import CollectionTabs from './components/collection-tabs/CollectionTabs';
import './CollectionLayout.css';

export default function CollectionLayout() {
    return (
        <ProfilePageLayout
            guestTitle="Koleksiyonum"
            guestMessage="Koleksiyonunu görmek için giriş yap."
            navigation={<CollectionTabs />}
        >
            <Outlet />
        </ProfilePageLayout>
    );
}
