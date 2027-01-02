import {useContext} from 'react';
import {FavoritesContext} from '@/features/favorites/FavoritesContext';
import CollectionMediaPage from '../components/collection-media/CollectionMediaPage';

export default function FavoritesPage() {
    const {favorites, status, retry} = useContext(FavoritesContext);

    return (
        <CollectionMediaPage
            entries={favorites}
            status={status}
            retryLoad={retry}
            title="Favorilerim"
            searchLabel="Favorilerinde ara"
            emptyMessage="Henüz favorin yok."
        />
    );
}
