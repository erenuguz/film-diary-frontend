import {useEffect, useState} from 'react';
import {getDiscoverGenres} from '@/features/catalog/api/discoverApi';

export function useDiscoverGenres(category) {
    const [state, setState] = useState({
        category: null,
        genres: [],
        error: null,
    });

    useEffect(() => {
        const controller = new AbortController();

        async function loadGenres() {
            try {
                const genres = await getDiscoverGenres(category, controller.signal);

                if (!controller.signal.aborted) {
                    setState({
                        category,
                        genres,
                        error: null,
                    });
                }
            } catch (error) {
                if (!controller.signal.aborted) {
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
            controller.abort();
        };
    }, [category]);

    const loading = state.category !== category;

    return {
        genres: loading ? [] : state.genres,
        error: loading ? null : state.error,
        loading,
    };
}
