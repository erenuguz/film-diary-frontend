import {useEffect, useState} from 'react';
import {getMovieDetails} from '../api/catalogApi';
import {toMovie} from '../mappers/movieMapper';

export function useMovieDetails(tmdbId) {
    const [state, setState] = useState({
        tmdbId: null,
        movie: null,
        error: null,
    });

    useEffect(() => {
        const controller = new AbortController();

        async function loadMovie() {
            try {
                const response = await getMovieDetails(tmdbId, {signal: controller.signal});

                if (!controller.signal.aborted) {
                    setState({
                        tmdbId,
                        movie: toMovie(response),
                        error: null,
                    });
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setState({
                        tmdbId,
                        movie: null,
                        error: error.message,
                    });
                }
            }
        }

        loadMovie();

        return () => {
            controller.abort();
        };
    }, [tmdbId]);

    const loading = state.tmdbId !== tmdbId;

    return {
        movie: loading ? null : state.movie,
        loading,
        error: loading ? null : state.error,
    };
}
