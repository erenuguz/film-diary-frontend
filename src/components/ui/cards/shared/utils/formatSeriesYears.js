export function formatSeriesYears({firstAirDate, lastAirDate, status}) {
    const start = firstAirDate?.slice(0, 4);
    const end = lastAirDate?.slice(0, 4);

    if (!start) return '';
    if (status === 'Returning Series') return `${start}–`;
    if (end && ['Ended', 'Canceled'].includes(status)) return `${start}–${end}`;
    return start;
}
