import {useContext, useState} from 'react';
import {useNavigate} from 'react-router';
import Button from '@/components/ui/button/Button';
import {ListsContext} from '@/features/lists/ListsContext';
import ListEditor from '@/features/lists/components/list-editor/ListEditor';
import ListCard from './components/list-card/ListCard';
import './ListsPage.css';

export default function ListsPage() {
    const {lists, status, retry, createList, editList, deleteList} = useContext(ListsContext);
    const [editing, setEditing] = useState(null);
    const [error, setError] = useState('');
    const [confirming, setConfirming] = useState(null);
    const [notice, setNotice] = useState('');
    const [deleting, setDeleting] = useState(null);
    const navigate = useNavigate();

    async function saveList(fields) {
        if (editing.list) {
            await editList(editing.list.id, fields);
            setEditing(null);
            setNotice('Liste güncellendi.');
            return;
        }

        const id = await createList(fields);
        setEditing(null);
        navigate(id);
    }

    async function removeList(list) {
        if (deleting) return;

        setError('');
        setNotice('');
        setDeleting(list.id);
        try {
            await deleteList(list.id);
            setConfirming(null);
            setNotice('Liste silindi.');
        } catch (failure) {
            setError(failure.message);
        } finally {
            setDeleting(null);
        }
    }

    return (
        <section className="collection-page lists-page" aria-labelledby="lists-page-title">
            <div className="lists-page__heading">
                <h1 id="lists-page-title">Listelerim</h1>
                {lists.length > 0 && <Button onClick={() => setEditing({})}>+ Yeni liste</Button>}
            </div>
            {notice && <p role="status">{notice}</p>}
            {error && <p role="alert">{error}</p>}
            {status === 'loading' && <p role="status">Listeler yükleniyor…</p>}
            {status === 'error' && (
                <>
                    <p role="alert">Listeler yüklenemedi.</p>
                    <Button variant="secondary" onClick={retry}>Tekrar Dene</Button>
                </>
            )}
            {status === 'ready' && lists.length > 0 && (
                <ul className="lists-page__grid">
                    {lists.map((list) => (
                        <ListCard key={list.id} list={list} onEdit={(list) => setEditing({list})}
                            onDelete={() => {
                                setNotice('');
                                setError('');
                                setConfirming(list.id);
                            }}
                            confirming={confirming === list.id}
                            onCancel={() => setConfirming(null)}
                            onConfirm={() => removeList(list)}
                            deleting={deleting !== null} />
                    ))}
                </ul>
            )}
            {status === 'ready' && lists.length === 0 && (
                <>
                    <p>Henüz bir listen yok.</p>
                    <Button onClick={() => setEditing({})}>İlk listeni oluştur</Button>
                </>
            )}
            {editing && (
                <ListEditor
                    list={editing.list}
                    submitLabel={editing.list ? 'Kaydet' : 'Oluştur'}
                    onSave={saveList}
                    onClose={() => setEditing(null)}
                />
            )}
        </section>
    );
}
