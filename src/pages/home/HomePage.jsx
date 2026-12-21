import Hero from './sections/hero/Hero';
import FeaturedMovies from './sections/featured-movies/FeaturedMovies';

const HERO_MOVIE_ID = 1368337;

export default function HomePage() {
    return (
        <>
            <Hero movieId={HERO_MOVIE_ID} />
            <FeaturedMovies />
        </>
    );
}
