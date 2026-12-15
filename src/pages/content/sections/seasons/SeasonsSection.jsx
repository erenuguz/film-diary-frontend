import {useState} from 'react';
import DetailSection from '../../components/detail-section/DetailSection';
import SeasonEpisodes from './components/season-episodes/SeasonEpisodes';
import './SeasonsSection.css';

export default function SeasonsSection({seriesId, seasons = []}) {
    const [pickedNumber, setPickedNumber] = useState(null);
    const defaultSeason = seasons.find(({number}) => number > 0) ?? seasons[0];
    const selectedNumber = pickedNumber ?? defaultSeason?.number;

    return (
        <DetailSection id="detail-seasons" title="Sezonlar ve Bölümler">
            {selectedNumber === undefined ? (
                <p className="detail-seasons__message">Sezon bilgisi bulunamadı.</p>
            ) : (
                <div className="detail-seasons">
                    <div className="detail-seasons__tabs" role="group" aria-label="Sezon seçimi">
                        {seasons.map(({number, title}) => (
                            <button
                                key={number}
                                type="button"
                                aria-pressed={number === selectedNumber}
                                onClick={() => setPickedNumber(number)}
                            >
                                {number === 0 ? title || 'Özel bölümler' : `${number}. Sezon`}
                            </button>
                        ))}
                    </div>
                    <SeasonEpisodes key={selectedNumber} seriesId={seriesId} seasonNumber={selectedNumber} />
                </div>
            )}
        </DetailSection>
    );
}
