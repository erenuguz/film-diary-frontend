import {useEffect, useState} from 'react';
import discoverData from '../data/discoverData';

export function useDiscoverGenres(category) {
    const [state, setState] = useState({
        category: null,
        genres: [],
        error: null,
    });

    useEffect(() => {
        let isActive = true;

        async function loadGenres() {
            try {
                const genres = await discoverData[category].loadGenres();

                if (isActive) {
                    setState({
                        category,
                        genres,
                        error: null,
                    });
                }
            } catch (error) {
                if (isActive) {
                    setState({
                        category,
                        genres: [],
                        error: error.message,
                    });
                }
            }
        }

        loadGenres();

        return () => {
            isActive = false;
        };
    }, [category]);

    const loading = state.category !== category;

    return {
        genres: loading ? [] : state.genres,
        error: loading ? null : state.error,
        loading,
    };
}
