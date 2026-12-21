import {getJson} from '../../../api/httpClient.js';
import {toMovie} from '../mappers/movieMapper.js';

export async function getPopularMovies(signal) {
    const data = await getJson('/api/catalog/tmdb/movies/popular?page=1', {signal});

    if (!Array.isArray(data?.items)) {
        throw new Error('Film listesi okunamadı.');
    }

    return data.items
        .filter((movie) => Number.isInteger(movie?.tmdbId) && movie.tmdbId > 0)
        .map(toMovie);
}

export async function getMovieDetails(id, signal) {
    const movie = await getJson(`/api/catalog/tmdb/movies/${id}`, {signal});

    if (movie?.tmdbId !== id || typeof movie.title !== 'string') {
        throw new Error('Film detayı okunamadı.');
    }

    return toMovie(movie);
}

export async function getMovieCollection(collectionId, signal) {
    const collection = await getJson(`/api/catalog/tmdb/movies/collections/${collectionId}`, {signal});

    if (!Array.isArray(collection?.movies)) {
        throw new Error('Film serisi okunamadı.');
    }

    return {
        title: collection.title,
        movies: collection.movies.filter((movie) =>
            Number.isInteger(movie?.id) && movie.id > 0 && typeof movie.title === 'string',
        ),
    };
}
