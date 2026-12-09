import MovieCard from '@/components/ui/movie-card/MovieCard';
import SectionHeader from '@/components/ui/section-header/SectionHeader';
import featuredMoviesData from './data/featuredMoviesData';
import './FeaturedMovies.css';

export default function FeaturedMovies({movies, loading, error}) {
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
                {loading && (
                    <p className="featured-movies__status" role="status">Filmler yükleniyor...</p>
                )}
                {error && (
                    <p className="featured-movies__status" role="alert">Filmler şu anda getirilemiyor.</p>
                )}
                {!loading && !error && movies.length === 0 && (
                    <p className="featured-movies__status" role="status">Gösterilecek film bulunamadı.</p>
                )}
                <div className="featured-movies__grid">
                    {movies.slice(0, featuredMoviesData.visibleCount).map((movie) => (
                        <MovieCard key={movie.id} movie={movie} variant="featured" />
                    ))}
                </div>
            </div>
        </section>
    );
}
