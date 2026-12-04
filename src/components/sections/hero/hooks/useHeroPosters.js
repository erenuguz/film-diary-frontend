import {useEffect, useState} from 'react';
import heroData from '../data/heroData';

export function useHeroPosters() {
    const [state, setState] = useState({
        posters: [],
        loading: true,
        error: null,
    });

    useEffect(() => {
        let isActive = true;

        async function loadPosters() {
            try {
                const posters = await heroData.loadPosters();

                if (isActive) {
                    setState({
                        posters,
                        loading: false,
                        error: null,
                    });
                }
            } catch (error) {
                if (isActive) {
                    setState({
                        posters: [],
                        loading: false,
                        error: error.message,
                    });
                }
            }
        }

        loadPosters();

        return () => {
            isActive = false;
        };
    }, []);

    return state;
}
