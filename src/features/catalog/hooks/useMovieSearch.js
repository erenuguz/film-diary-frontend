import {useEffect, useState} from 'react';
import {searchMovies} from '../api/catalogApi';
import {toMovie} from '../mappers/movieMapper';

export function useMovieSearch(query) {
    const [state, setState] = useState({
        query: '',
        movies: [],
        loading: false,
        error: null,
    });

    const searchTerm = query.trim();

    useEffect(() => {
        if (!searchTerm) {
            return;
        }

        let isActive = true;

        const timer = setTimeout(async () => {
            setState({
                query: searchTerm,
                movies: [],
                loading: true,
                error: null,
            });

            try {
                const response = await searchMovies(searchTerm);

                if (isActive) {
                    setState({
                        query: searchTerm,
                        movies: response.items.map(toMovie),
                        loading: false,
                        error: null,
                    });
                }
            } catch (error) {
                if (isActive) {
                    setState({
                        query: searchTerm,
                        movies: [],
                        loading: false,
                        error: error.message,
                    });
                }
            }
        }, 300);

        return () => {
            clearTimeout(timer);
            isActive = false;
        };
    }, [searchTerm]);

    if (!searchTerm || state.query !== searchTerm) {
        return {
            movies: [],
            loading: Boolean(searchTerm),
            error: null,
        };
    }

    return {
        movies: state.movies,
        loading: state.loading,
        error: state.error,
    };
}
