import FeaturedMovies from '@/components/sections/featured-movies/FeaturedMovies';
import Features from '@/components/sections/features/Features';
import GroupPreview from '@/components/sections/group-preview/GroupPreview';
import Hero from '@/components/sections/hero/Hero';
import {usePopularMovies} from '@/features/catalog/hooks/usePopularMovies';

export default function HomePage() {
    const {movies, loading, error} = usePopularMovies();

    return (
        <>
            <Hero movies={movies} loading={loading} error={error} />
            <FeaturedMovies movies={movies} loading={loading} error={error} />
            <Features />
            <GroupPreview />
        </>
    );
}
