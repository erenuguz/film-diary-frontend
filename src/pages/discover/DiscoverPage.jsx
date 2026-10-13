import SectionHeader from '@/components/ui/section-header/SectionHeader';
import './DiscoverPage.css';
import DiscoverSidebar from './components/sidebar/DiscoverSidebar';
import DiscoverResults from './components/results/DiscoverResults';
import {useState} from 'react';
import ActiveFilters from './components/active-filters/ActiveFilters';
import discoverMockData from './data/discoverMockData';
import MobileFilterButton from './components/mobile-filters/MobileFilterButton';
import MobileFilters from './components/mobile-filters/MobileFilters';

export default function DiscoverPage() {
    const [category, setCategory] = useState('movie');
    const [isFiltersOpen, setIsFiltersOpen] = useState(false);

    const closeFilters = () => {
        setIsFiltersOpen(false);
    };
    return (
        <section className="discover" aria-labelledby="discover-title">
            <div className="discover__inner">
                <SectionHeader
                    as="h1"
                    titleId="discover-title"
                    title="Keşfet"
                    description="Bir sonraki film veya dizini bul."
                />
                <ActiveFilters filters={discoverMockData.activeFilters} />

                <div className="discover__layout">
                    <DiscoverSidebar
                        category={category}
                        onCategoryChange={setCategory}
                    />

                    <DiscoverResults category={category} />
                </div>
            </div>
            <MobileFilterButton onClick={() => setIsFiltersOpen(true)} />
            <MobileFilters
                isOpen={isFiltersOpen}
                onClose={closeFilters}
                category={category}
                onCategoryChange={setCategory}
            />
        </section>
    );
}
