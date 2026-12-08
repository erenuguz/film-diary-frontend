export function getRatingRangeError(minRating, maxRating) {
    const isValidRating = (value) =>
        value === '' ||
        (value.trim() !== '' &&
            Number.isFinite(Number(value)) &&
            Number(value) >= 0 &&
            Number(value) <= 10);

    if (!isValidRating(minRating) || !isValidRating(maxRating)) {
        return 'Puan 0 ile 10 arasında olmalıdır.';
    }

    if (
        minRating !== '' &&
        maxRating !== '' &&
        Number(minRating) > Number(maxRating)
    ) {
        return 'En az değeri en çok değerinden büyük olamaz.';
    }

    return '';
}
