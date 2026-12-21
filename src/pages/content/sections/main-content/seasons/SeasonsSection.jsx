import {useCallback, useState} from 'react';
import Button from '@/components/ui/button/Button';
import {getSeriesSeason} from '@/features/catalog/api/catalogApi';
import {useVisibleCatalogResource} from '@/features/catalog/hooks/useVisibleCatalogResource';
import SeasonEpisodes from './season-episodes/SeasonEpisodes';
import './SeasonsSection.css';

export default function SeasonsSection({seriesId, seasons = []}) {
    const [selection, setSelection] = useState(null);
    const [attempt, setAttempt] = useState(0);
    const defaultSeason = seasons.find(({number}) => number > 0) ?? seasons[0];
    const selectedNumber = selection ?? defaultSeason?.number;
    const loadEpisodes = useCallback(
        (signal) => getSeriesSeason(seriesId, selectedNumber, signal),
        [seriesId, selectedNumber],
    );
    const {ref, data: episodes, loading, failed} = useVisibleCatalogResource(
        Number.isInteger(selectedNumber) ? `season:${seriesId}:${selectedNumber}:${attempt}` : null,
        loadEpisodes,
    );

    return (
        <section ref={ref} className="detail-seasons-section" id="detail-seasons" aria-labelledby="detail-seasons-title">
            <header>
                <h2 id="detail-seasons-title">Sezonlar ve Bölümler</h2>
            </header>
            {selectedNumber === undefined ? (
                <p className="detail-seasons__message">Sezon bilgisi bulunamadı.</p>
            ) : (
                <div className="detail-seasons">
                    <div className="detail-seasons__tabs" role="group" aria-label="Sezon seçimi">
                        {seasons.map(({number, title}) => (
                            <Button
                                size="small"
                                variant="ghost"
                                key={number}
                                type="button"
                                aria-pressed={number === selectedNumber}
                                onClick={() => setSelection(number)}
                            >
                                {number === 0 ? title || 'Özel bölümler' : `${number}. Sezon`}
                            </Button>
                        ))}
                    </div>
                    <SeasonEpisodes
                        episodes={episodes ?? []}
                        loading={loading}
                        failed={failed}
                        retry={() => setAttempt((current) => current + 1)}
                    />
                </div>
            )}
        </section>
    );
}
