import './SeriesCardStatus.css';

const statusLabels = {
    Ended: 'Final yaptı',
    'Returning Series': 'Devam ediyor',
    Canceled: 'İptal edildi',
};

export default function SeriesCardStatus({status}) {
    const label = statusLabels[status];
    return label ? <p className="series-card-status">{label}</p> : null;
}
