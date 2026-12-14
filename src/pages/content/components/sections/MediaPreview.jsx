import DetailSection from './DetailSection';
import PreviewTiles from './PreviewTiles';

export default function MediaPreview({media}) {
    return (
        <DetailSection id="detail-media" title="Fragman ve Görseller">
            <PreviewTiles items={media} variant="media" />
        </DetailSection>
    );
}
