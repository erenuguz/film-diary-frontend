import SectionHeader from '@/components/ui/section-header/SectionHeader';
import featuresData from './data/featuresData';
import FeatureCard from './components/feature-card/FeatureCard';
import './Features.css';

export default function Features() {
    return (
        <section className="features" aria-labelledby="features-title">
            <div className="features__inner">
                <SectionHeader
                    titleId="features-title"
                    title={featuresData.title}
                    description={featuresData.description}
                />
                <div className="features__grid">
                    {featuresData.items.map((feature) => (
                        <FeatureCard key={feature.id} feature={feature} />
                    ))}
                </div>
            </div>
        </section>
    );
}
