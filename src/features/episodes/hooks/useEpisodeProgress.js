import {useCallback, useContext, useState} from 'react';
import {WatchlistContext} from '@/features/watchlist/WatchlistContext';
import {getEpisodeProgress, updateEpisodeProgress, updateEpisodeBatch, updateTracking, undoEpisodeBatch} from '../api/episodeProgressApi';
import {useEpisodeResource} from './useEpisodeResource';

export function useEpisodeProgress(seriesId) {
    const load = useCallback(signal => getEpisodeProgress(seriesId, signal), [seriesId]);
    const progress = useEpisodeResource(load);
    const watchlist = useContext(WatchlistContext);
    const [operation, setOperation] = useState(null);
    const current = operation?.signal === progress.signal ? operation : null;

    async function run(action, removeFromWatchlist = false) {
        if (progress.status !== 'ready' || current?.pending) return;
        const {signal} = progress;
        setOperation({signal, pending: true});
        try {
            const result = await action(signal);
            if (!signal.aborted) {
                if (removeFromWatchlist) watchlist.retry();
                window.dispatchEvent(new Event('film-diary:episode-progress'));
            }
            return signal.aborted ? undefined : (result ?? true);
        } catch (error) {
            if (!signal.aborted) setOperation({signal, pending: false, error: error.message || 'İşlem tamamlanamadı.'});
        }
    }

    return {...progress, pending: current?.pending, error: current?.error,
        setWatched: (season, episode, watched, confirmUnknown = false) => run(signal => updateEpisodeProgress(seriesId, season, episode, watched, signal, confirmUnknown), watched && season > 0),
        setTracking: preference => run(signal => updateTracking(seriesId, preference, signal), preference === 'active'),
        undoBatch: token => run(signal=>undoEpisodeBatch(seriesId,token,signal)),
        batch: fields => run(signal => updateEpisodeBatch(seriesId, fields, signal), fields.watched && (fields.scope === 'all' || fields.season > 0)),
    };
}
