import {useParams} from 'react-router';
import MovieContent from './components/MovieContent';
import SeriesContent from './components/SeriesContent';
import './ContentPage.css';

export default function ContentPage({contentType}) {
    const {movieId, seriesId} = useParams();

    return (
        <section
            className="content-page"
            aria-labelledby="content-title"
        >
            <div className="content-page__inner">
                {contentType === 'movie' ? (
                    <MovieContent tmdbId={movieId} />
                ) : (
                    <SeriesContent tmdbId={seriesId} />
                )}
            </div>
        </section>
    );
}