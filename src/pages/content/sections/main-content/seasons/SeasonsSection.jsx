import {useCallback, useEffect, useState} from 'react';
import {Link, useLocation, useSearchParams} from 'react-router';
import Button from '@/components/ui/button/Button';
import {getSeriesSeason} from '@/features/catalog/api/seriesApi';
import {useVisibleCatalogResource} from '@/features/catalog/hooks/useVisibleCatalogResource';
import {useEpisodeProgress} from '@/features/episodes/hooks/useEpisodeProgress';
import {episodeHref} from '@/features/episodes/utils/episodeLinks';
import SeasonEpisodes from './season-episodes/SeasonEpisodes';
import './SeasonsSection.css';

export default function SeasonsSection({seriesId, seasons = []}) {
    const [params, setParams] = useSearchParams();
    const {hash} = useLocation();
    const [attempt, setAttempt] = useState(0);
    const defaultSeason = seasons.find(({number}) => number > 0) ?? seasons[0];
    const requested = params.get('season');
    const selectedNumber = requested !== null && seasons.some(({number}) => String(number) === requested)
        ? Number(requested) : defaultSeason?.number;
    const loadEpisodes = useCallback(
        (signal) => getSeriesSeason(seriesId, selectedNumber, signal),
        [seriesId, selectedNumber],
    );
    const {ref, data: episodes, loading, failed} = useVisibleCatalogResource(
        Number.isInteger(selectedNumber) ? `season:${seriesId}:${selectedNumber}:${attempt}` : null,
        loadEpisodes,
    );
    const progress = useEpisodeProgress(seriesId);
    const watched = new Set(progress.data?.watched.filter(({season}) => season === selectedNumber)
        .map(({episode}) => episode));
    const count = episodes?.filter(({number}) => watched.has(number)).length;

    useEffect(() => {
        if (!/^#episode-\d+-\d+$/.test(hash)) return;
        const target = episodes ? document.getElementById(hash.slice(1)) : ref.current;
        if (!target) return;
        const frame = requestAnimationFrame(() => {
            if (episodes) target.focus({preventScroll: true});
            target.scrollIntoView({block: 'start'});
        });
        return () => cancelAnimationFrame(frame);
    }, [episodes, hash, ref]);

    function selectSeason(number) {
        const next = new URLSearchParams(params);
        next.set('season', String(number));
        setParams(next, {replace: true, preventScrollReset: true});
    }

    return (
        <section ref={ref} className="detail-seasons-section" id="detail-seasons" aria-labelledby="detail-seasons-title">
            <header>
                <h2 id="detail-seasons-title">Sezonlar ve Bölümler</h2>
                {progress.data?.next && (
                    <Link className="button button--secondary button--small" to={episodeHref(seriesId, progress.data.next)}
                        preventScrollReset>
                        Sıradaki bölüm · S{progress.data.next.season} B{progress.data.next.episode}
                    </Link>
                )}
            </header>
            {selectedNumber === undefined ? (
                <p className="detail-seasons__message">Sezon bilgisi bulunamadı.</p>
            ) : (
                <div className="detail-seasons">
                    <div className="detail-seasons__tabs" role="group" aria-label="Sezon seçimi">
                        {seasons.map(({number, title}) => (
                            <Button size="small" variant="ghost" key={number}
                                aria-pressed={number === selectedNumber} onClick={() => selectSeason(number)}>
                                {number === 0 ? title || 'Özel bölümler' : `${number}. Sezon`}
                            </Button>
                        ))}
                    </div>
                    {progress.status === 'ready' && episodes?.length > 0 && (
                        <p className="detail-seasons__message" role="status">{count} / {episodes.length} bölüm izlendi</p>
                    )}
                    {(progress.status === 'error' || progress.data?.incomplete) && (
                        <div className="season-episodes__retry">
                            <p role="alert">{progress.status === 'error' ? 'İzleme durumu yüklenemedi.' : 'Sıradaki bölüm yüklenemedi.'}</p>
                            <Button onClick={progress.reload} variant="secondary" size="small">Tekrar dene</Button>
                        </div>
                    )}
                    {progress.error && <p role="alert">{progress.error}</p>}
                    <SeasonEpisodes episodes={episodes ?? []} loading={loading} failed={failed}
                        retry={() => setAttempt((current) => current + 1)} season={selectedNumber} watched={watched}
                        status={progress.status} pending={progress.pending} onWatched={progress.setWatched} />
                </div>
            )}
        </section>
    );
}
