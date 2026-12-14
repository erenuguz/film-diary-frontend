import DetailSection from './DetailSection';

export default function AboutSection({overview}) {
    return (
        <DetailSection id="detail-about" title="Hakkında">
            <p>{overview}</p>
        </DetailSection>
    );
}
