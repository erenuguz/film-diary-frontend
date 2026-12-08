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
        const controller = new AbortController();

        async function loadSeries() {
            try {
                const response = await getSeriesDetails(tmdbId, {signal: controller.signal});

                if (!controller.signal.aborted) {
                    setState({
                        tmdbId,
                        series: toSeries(response),
                        error: null,
                    });
                }
            } catch (error) {
                if (!controller.signal.aborted) {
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
            controller.abort();
        };
    }, [tmdbId]);

    const loading = state.tmdbId !== tmdbId;

    return {
        series: loading ? null : state.series,
        loading,
        error: loading ? null : state.error,
    };
}
