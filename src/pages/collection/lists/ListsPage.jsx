import {useContext, useState} from 'react';
import {useNavigate} from 'react-router';
import Button from '@/components/ui/button/Button';
import {ListsContext} from '@/features/lists/ListsContext';
import ListEditor from '@/features/lists/components/list-editor/ListEditor';
import ListCard from './components/list-card/ListCard';
import './ListsPage.css';

export default function ListsPage() {
    const {lists, createList, editList, deleteList} = useContext(ListsContext);
    const [editing, setEditing] = useState(null);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    function saveList(fields) {
        if (editing.list) {
            editList(editing.list.id, fields);
            setEditing(null);
            return;
        }

        const id = createList(fields);
        setEditing(null);
        navigate(id);
    }

    function removeList(list) {
        if (!window.confirm(`“${list.name}” listesini silmek istiyor musun?`)) return;

        setError('');
        try {
            deleteList(list.id);
        } catch (failure) {
            setError(failure.message);
        }
    }

    return (
        <section className="collection-page lists-page" aria-labelledby="lists-page-title">
            <div className="lists-page__heading">
                <h1 id="lists-page-title">Listelerim</h1>
                {lists.length > 0 && <Button onClick={() => setEditing({})}>+ Yeni liste</Button>}
            </div>
            {error && <p role="alert">{error}</p>}
            {lists.length > 0 ? (
                <ul className="lists-page__grid">
                    {lists.map((list) => (
                        <ListCard key={list.id} list={list} onEdit={(list) => setEditing({list})} onDelete={removeList} />
                    ))}
                </ul>
            ) : (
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
