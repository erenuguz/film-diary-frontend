import SectionHeader from '@/components/ui/section-header/SectionHeader';
import groupPreviewData from './data/groupPreviewData';
import GroupCard from './components/GroupCard';
import GroupRecommendation from './components/GroupRecommendation';
import './GroupPreview.css';

export default function GroupPreview() {
    return (
        <section
            className="group-preview"
            aria-labelledby="group-preview-title"
        >
            <div className="group-preview__inner">
                <SectionHeader
                    titleId="group-preview-title"
                    title={groupPreviewData.title}
                    description={groupPreviewData.description}
                />
                <div className="group-preview__content">
                    <GroupCard group={groupPreviewData.group} />
                    <GroupRecommendation
                        recommendation={groupPreviewData.recommendation}
                    />
                </div>
            </div>
        </section>
    );
}
