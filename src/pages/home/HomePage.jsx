import Hero from '@/components/sections/hero/Hero';
import FeaturedMovies from '@/components/sections/featured-movies/FeaturedMovies';
import Features from '@/components/sections/features/Features';
import GroupPreview from '@/components/sections/group-preview/GroupPreview';

export default function HomePage() {
    return (
        <main>
            <Hero />
            <FeaturedMovies />
            <Features />
            <GroupPreview />
        </main>
    );
}
