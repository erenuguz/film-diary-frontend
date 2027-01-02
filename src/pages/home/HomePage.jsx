import ContinueWatching from './sections/continue-watching/ContinueWatching';
import Hero from './sections/hero/Hero';
import FeaturedMovies from './sections/featured-movies/FeaturedMovies';
import FeaturedSeries from './sections/featured-series/FeaturedSeries';

const HERO_MOVIE_ID = 1423191;

export default function HomePage() {
    return (
        <>
            <Hero movieId={HERO_MOVIE_ID} />
            <ContinueWatching />
            <FeaturedMovies />
            <FeaturedSeries />
        </>
    );
}
