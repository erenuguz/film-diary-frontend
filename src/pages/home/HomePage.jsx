import FeaturedMovies from './sections/featured-movies/FeaturedMovies';
import Features from './sections/features/Features';
import GroupPreview from './sections/group-preview/GroupPreview';
import Hero from './sections/hero/Hero';
import {usePopularMovies} from '@/features/catalog/hooks/usePopularMovies';

export default function HomePage() {
    const {movies, loading, error} = usePopularMovies();

    return (
        <>
            <Hero />
            <FeaturedMovies movies={movies} loading={loading} error={error} />
            <Features />
            <GroupPreview />
        </>
    );
}
