import './SeriesCardStatus.css';

const statusLabels = {
    Ended: 'Final yaptı',
    'Returning Series': 'Devam ediyor',
    Canceled: 'İptal edildi',
};

export default function SeriesCardStatus({status}) {
    const label = statusLabels[status];

    if (!label) {
        return null;
    }

    return <p className="series-card-status">{label}</p>;
}
