import Hero from './sections/hero/Hero';
import FeaturedMovies from './sections/featured-movies/FeaturedMovies';
import FeaturedSeries from './sections/featured-series/FeaturedSeries';

const HERO_MOVIE_ID = 1368337;

export default function HomePage() {
    return (
        <>
            <Hero movieId={HERO_MOVIE_ID} />
            <FeaturedMovies />
            <FeaturedSeries />
        </>
    );
}
