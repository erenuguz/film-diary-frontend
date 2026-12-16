import FeaturedMovies from './sections/featured-movies/FeaturedMovies';
import Features from './sections/features/Features';
import GroupPreview from './sections/group-preview/GroupPreview';
import Hero from './sections/hero/Hero';

export default function HomePage() {
    return (
        <>
            <Hero />
            <FeaturedMovies />
            <Features />
            <GroupPreview />
        </>
    );
}
