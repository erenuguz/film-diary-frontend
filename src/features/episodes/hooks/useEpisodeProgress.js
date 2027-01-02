import {useCallback, useState} from 'react';
import {getEpisodeProgress, updateEpisodeProgress} from '../api/episodeProgressApi';
import {useEpisodeResource} from './useEpisodeResource';

export function useEpisodeProgress(seriesId) {
    const load = useCallback((signal) => getEpisodeProgress(seriesId, signal), [seriesId]);
    const progress = useEpisodeResource(load);
    const [operation, setOperation] = useState(null);
    const current = operation?.signal === progress.signal ? operation : null;

    async function setWatched(season, episode, watched) {
        if (progress.status !== 'ready' || current?.pending) return;
        const {signal} = progress;
        setOperation({signal, pending: true});

        try {
            await updateEpisodeProgress(seriesId, season, episode, watched, signal);
            if (!signal.aborted) progress.reload();
        } catch (error) {
            if (!signal.aborted) setOperation({signal, pending: false, error: error.message});
        }
    }

    return {...progress, setWatched, pending: current?.pending, error: current?.error};
}
