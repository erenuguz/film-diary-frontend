import EmptyState from '@/components/ui/empty-state/EmptyState';

export default function CommentsEmptyState({title = 'Henüz yorum yok'}) {
    return <EmptyState title={title} />;
}
