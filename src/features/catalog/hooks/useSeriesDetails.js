import {useEffect, useState} from 'react';
import {getSeriesDetails} from '../api/catalogApi';
import {toSeries} from '../mappers/seriesMapper';

export function useSeriesDetails(tmdbId) {
    const [state, setState] = useState({
        tmdbId: null,
        series: null,
        error: null,
    });

    useEffect(() => {
        let isActive = true;

        async function loadSeries() {
            try {
                const response = await getSeriesDetails(tmdbId);

                if (isActive) {
                    setState({
                        tmdbId,
                        series: toSeries(response),
                        error: null,
                    });
                }
            } catch (error) {
                if (isActive) {
                    setState({
                        tmdbId,
                        series: null,
                        error: error.message,
                    });
                }
            }
        }

        loadSeries();

        return () => {
            isActive = false;
        };
    }, [tmdbId]);

    const loading = state.tmdbId !== tmdbId;

    return {
        series: loading ? null : state.series,
        loading,
        error: loading ? null : state.error,
    };
}
