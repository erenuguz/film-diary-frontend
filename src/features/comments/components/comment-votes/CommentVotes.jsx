import Button from '@/components/ui/button/Button';

export default function CommentVotes({comment, canVote, disabled, onVote}) {
    const options = [
        {value: 1, label: 'Beğen', count: comment.likeCount ?? 0},
        {value: -1, label: 'Beğenme', count: comment.dislikeCount ?? 0},
    ];

    return (
        <div className="comment-card__actions" role="group" aria-label="Yorum oyları">
            {options.map(({value, label, count}) => {
                const selected = comment.viewerVote === value;
                return (
                    <Button
                        key={value}
                        size="small"
                        variant={selected ? 'primary' : 'secondary'}
                        aria-pressed={selected}
                        disabled={disabled}
                        popoverTarget={canVote ? undefined : 'header-login-popover'}
                        onClick={canVote ? () => onVote(selected ? 0 : value) : undefined}
                    >
                        {label} <span>{count}</span>
                    </Button>
                );
            })}
        </div>
    );
}
