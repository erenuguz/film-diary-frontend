import Button from '@/components/ui/button/Button';
import {reviewPreviews} from '@/pages/content/data/detailPreviewData';
import DetailSection from '@/pages/content/components/detail-section/DetailSection';
import './CommentsPreview.css';

export default function CommentsPreview() {
    return (
        <DetailSection
            id="detail-comments"
            title="Topluluk yorumları"
            action={<Button size="small" disabled>Yorum yaz</Button>}
        >
            <ul className="detail-comments">
                {reviewPreviews.map(({author, date, score, text, spoiler}) => (
                    <li key={author}>
                        <span className="detail-comments__avatar" aria-hidden="true">
                            {author[0].toLocaleUpperCase('tr-TR')}
                        </span>
                        <div className="detail-comments__body">
                            <p className="detail-comments__meta">
                                <strong>{author}</strong>
                                <span>{date}</span>
                                <span><span aria-hidden="true">★</span> {score}/10</span>
                            </p>
                            {spoiler ? (
                                <div className="detail-comments__spoiler">
                                    <p>Bu örnek yorum spoiler içeriyor.</p>
                                    <Button variant="secondary" size="small" disabled>Spoileri göster</Button>
                                </div>
                            ) : <p>{text}</p>}
                        </div>
                    </li>
                ))}
            </ul>
        </DetailSection>
    );
}
