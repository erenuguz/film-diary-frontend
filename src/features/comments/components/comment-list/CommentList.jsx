import Button from '@/components/ui/button/Button';
import CommentsEmptyState from '../comments-empty-state/CommentsEmptyState';
import './CommentList.css';

export default function CommentList({page, items = page.items, renderItem, emptyTitle}) {
    if (page.status === 'loading') return <p role="status">Yorumlar yükleniyor…</p>;

    if (page.status === 'error') {
        return (
            <div className="comment-list__controls">
                <p role="alert">Yorumlar yüklenemedi.</p>
                <Button size="small" variant="secondary" onClick={page.reload}>Tekrar dene</Button>
            </div>
        );
    }

    return (
        <>
            {items.length ? (
                <ul className="comment-list">
                    {items.map((comment) => <li key={comment.id}>{renderItem(comment)}</li>)}
                </ul>
            ) : <CommentsEmptyState title={emptyTitle} />}
            {page.hasMore && (
                <div className="comment-list__controls">
                    {page.moreError && <p role="alert">Daha fazla yorum yüklenemedi.</p>}
                    <Button size="small" variant="secondary" onClick={page.loadMore} disabled={page.loadingMore}>
                        {page.loadingMore ? 'Yükleniyor…' : 'Daha fazla yorum'}
                    </Button>
                </div>
            )}
        </>
    );
}
