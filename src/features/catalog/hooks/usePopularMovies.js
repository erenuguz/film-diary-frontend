import {useEffect, useState} from 'react';
import {getPopularMovies} from '../api/catalogApi';
import {toMovie} from '../mappers/movieMapper';

export function usePopularMovies() {
    const [state, setState] = useState({
        movies: [],
        loading: true,
        error: null,
    });

    useEffect(() => {
        const controller = new AbortController();

        async function loadMovies() {
            try {
                const data = await getPopularMovies(1, {
                    signal: controller.signal,
                });

                if (!controller.signal.aborted) {
                    setState({
                        movies: data.items.map(toMovie),
                        loading: false,
                        error: null,
                    });
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setState({
                        movies: [],
                        loading: false,
                        error: error.message,
                    });
                }
            }
        }

        loadMovies();

        return () => {
            controller.abort();
        };
    }, []);

    return state;
}
