import {useContext} from 'react';
import {useParams} from 'react-router';
import Button from '@/components/ui/button/Button';
import {ListsContext} from '@/features/lists/ListsContext';
import ListPicker from '@/features/lists/components/list-picker/ListPicker';
import CollectionMediaPage from '../../components/collection-media/CollectionMediaPage';

function renderUnavailableAction({mediaType, tmdbId, posterUrl}) {
    return <ListPicker mediaType={mediaType} tmdbId={tmdbId} posterUrl={posterUrl} variant="secondary" />;
}

export default function ListDetailPage() {
    const {listId} = useParams();
    const {lists} = useContext(ListsContext);
    const list = lists.find(({id}) => id === listId);
    const backButton = <Button href="/my/lists" variant="secondary" size="small">← Listelerim</Button>;

    if (!list) {
        return (
            <section className="collection-page">
                {backButton}
                <h1>Liste bulunamadı</h1>
            </section>
        );
    }

    return (
        <CollectionMediaPage
            key={listId}
            entries={list.items}
            status="ready"
            title={list.name}
            description={list.description}
            headingAction={backButton}
            searchLabel="Listede ara"
            emptyMessage="Bu listede henüz içerik yok."
            renderUnavailableAction={renderUnavailableAction}
        />
    );
}
