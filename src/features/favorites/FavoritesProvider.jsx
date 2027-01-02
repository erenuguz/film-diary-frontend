import {useMediaCollection} from '@/features/collection/hooks/useMediaCollection';
import {FavoritesContext} from './FavoritesContext';
import {getFavorites, updateFavorite} from './api/favoritesApi';

export default function FavoritesProvider({children}) {
    const {items, status, hasItem, setItem} = useMediaCollection(getFavorites, updateFavorite);

    return (
        <FavoritesContext.Provider value={{
            favorites: items,
            status,
            isFavorite: hasItem,
            setFavorite: setItem,
        }}>
            {children}
        </FavoritesContext.Provider>
    );
}
