import DetailSection from './DetailSection';
import PreviewTiles from './PreviewTiles';

export default function CastPreview({cast}) {
    return (
        <DetailSection id="detail-cast" title="Oyuncular ve Ekip">
            <PreviewTiles items={cast} variant="cast" />
        </DetailSection>
    );
}
