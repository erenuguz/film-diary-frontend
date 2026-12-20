import CatalogCard from '@/features/catalog/CatalogCard';
import SectionHeader from '@/components/ui/section-header/SectionHeader';
import {usePopularMovies} from '@/features/catalog/hooks/usePopularMovies';
import featuredMoviesData from './data/featuredMoviesData';
import './FeaturedMovies.css';

export default function FeaturedMovies() {
    const {movies, loading, error} = usePopularMovies();

    return (
        <section
            className="featured-movies"
            aria-labelledby="featured-movies-title"
        >
            <div className="featured-movies__inner">
                <SectionHeader
                    title={featuredMoviesData.title}
                    titleId="featured-movies-title"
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
                        <CatalogCard key={movie.id} content={movie} contentType="movie" />
                    ))}
                </div>
            </div>
        </section>
    );
}
