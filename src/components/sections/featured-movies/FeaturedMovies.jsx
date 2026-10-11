import SectionHeader from '@/components/ui/section-header/SectionHeader';
import featuredMoviesData from './data/featuredMoviesData';
import './FeaturedMovies.css';
import MovieCard from '@/components/ui/movie-card/MovieCard';

export default function FeaturedMovies() {
    return (
        <section
            className="featured-movies"
            aria-labelledby="featured-movies-title"
        >
            <div className="featured-movies__inner">
                <SectionHeader
                    titleId="featured-movies-title"
                    title={featuredMoviesData.title}
                    description={featuredMoviesData.description}
                    linkLabel={featuredMoviesData.linkLabel}
                    linkHref={featuredMoviesData.linkHref}
                />
                <div className="featured-movies__grid">
                    {featuredMoviesData.movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            </div>
        </section>
    );
}
