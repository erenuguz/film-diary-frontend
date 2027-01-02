import Button from '@/components/ui/button/Button';

export default function CommentOwnerActions({confirming, disabled, onEdit, onDelete, onConfirm, onCancel}) {
    if (confirming) {
        return (
            <div className="comment-card__actions" role="group" aria-label="Yorumu silme onayı">
                <span>Bu yorum silinsin mi?</span>
                <Button size="small" variant="secondary" onClick={onCancel} disabled={disabled}>Vazgeç</Button>
                <Button size="small" onClick={onConfirm} disabled={disabled}>Yorumu sil</Button>
            </div>
        );
    }

    return (
        <div className="comment-card__actions" role="group" aria-label="Yorum işlemleri">
            <Button size="small" variant="secondary" onClick={onEdit} disabled={disabled}>Düzenle</Button>
            <Button size="small" variant="secondary" onClick={onDelete} disabled={disabled}>Sil</Button>
        </div>
    );
}
