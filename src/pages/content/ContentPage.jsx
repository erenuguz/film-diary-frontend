import {useParams} from 'react-router';
import MovieContent from './components/MovieContent';
import SeriesContent from './components/SeriesContent';
import './ContentPage.css';

export default function ContentPage({contentType}) {
    const {movieId, seriesId} = useParams();

    return (
        <div className="content-page">
            {contentType === 'movie' ? (
                <MovieContent key={movieId} tmdbId={movieId} />
            ) : (
                <SeriesContent key={seriesId} tmdbId={seriesId} />
            )}
        </div>
    );
}
