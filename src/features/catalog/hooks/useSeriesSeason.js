import {useEffect, useState} from 'react';
import {getSeriesSeason} from '../api/catalogApi';

export function useSeriesSeason(seriesId, seasonNumber) {
    const [attempt, setAttempt] = useState(0);
    const [result, setResult] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        getSeriesSeason(seriesId, seasonNumber, {signal: controller.signal})
            .then((data) => {
                if (!controller.signal.aborted) {
                    setResult({seriesId, seasonNumber, attempt, episodes: data.episodes ?? [], failed: false});
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setResult({seriesId, seasonNumber, attempt, episodes: [], failed: true});
                }
            });

        return () => controller.abort();
    }, [seriesId, seasonNumber, attempt]);

    const current = result?.seriesId === seriesId &&
        result.seasonNumber === seasonNumber && result.attempt === attempt ? result : null;

    return {
        episodes: current?.episodes ?? [],
        loading: !current,
        failed: current?.failed ?? false,
        retry: () => setAttempt((previous) => previous + 1),
    };
}
