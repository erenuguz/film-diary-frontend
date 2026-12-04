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
        let isActive = true;

        async function loadMovies() {
            try {
                const data = await getPopularMovies(1);

                if (isActive) {
                    setState({
                        movies: data.items.map(toMovie),
                        loading: false,
                        error: null,
                    });
                }
            } catch (error) {
                if (isActive) {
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
            isActive = false;
        };
    }, []);

    return state;
}
