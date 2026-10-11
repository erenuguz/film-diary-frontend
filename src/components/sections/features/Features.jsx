import SectionHeader from '@/components/ui/section-header/SectionHeader';
import featuresData from './data/featuresData';
import './Features.css';
import FeatureCard from './components/FeatureCard';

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
