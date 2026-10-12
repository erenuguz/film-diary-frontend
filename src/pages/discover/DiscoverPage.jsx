import SectionHeader from '@/components/ui/section-header/SectionHeader';
import './DiscoverPage.css';

export default function DiscoverPage() {
    return (
        <section className="discover" aria-labelledby="discover-title">
            <div className="discover__inner">
                <SectionHeader
                    titleId="discover-title"
                    title="Keşfet"
                    description="Bir sonraki film veya dizini bul."
                />
            </div>
        </section>
    );
}
