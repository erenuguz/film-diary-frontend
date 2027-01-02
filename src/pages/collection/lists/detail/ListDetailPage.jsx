import {useContext} from 'react';
import {useParams} from 'react-router';
import Button from '@/components/ui/button/Button';
import {ListsContext} from '@/features/lists/ListsContext';
import ShareListControls from '@/features/lists/components/share-list-controls/ShareListControls';
import ListPicker from '@/features/lists/components/list-picker/ListPicker';
import CollectionMediaPage from '../../components/collection-media/CollectionMediaPage';

function renderUnavailableAction({mediaType, tmdbId, posterUrl}) {
    return <ListPicker mediaType={mediaType} tmdbId={tmdbId} posterUrl={posterUrl} variant="secondary" />;
}

export default function ListDetailPage() {
    const {listId} = useParams();
    const {lists, status, retry} = useContext(ListsContext);
    const list = lists.find(({id}) => id === listId);
    const backButton = <Button href="/my/lists" variant="secondary" size="small">← Listelerim</Button>;

    if (status !== 'ready' || !list) {
        return (
            <section className="collection-page">
                {backButton}
                {status === 'ready' && <h1>Liste bulunamadı</h1>}
                {status === 'loading' && <p role="status">Liste yükleniyor…</p>}
                {status === 'error' && (
                    <>
                        <p role="alert">Liste yüklenemedi.</p>
                        <Button variant="secondary" onClick={retry}>Tekrar Dene</Button>
                    </>
                )}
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
            headingDetails={<ShareListControls key={listId} listId={listId} />}
            searchLabel="Listede ara"
            emptyMessage="Bu listede henüz içerik yok."
            renderUnavailableAction={renderUnavailableAction}
        />
    );
}
