export function getYearRangeError(yearFrom, yearTo) {
    const isValidYear = (value) =>
        value === '' || (/^\d{1,4}$/.test(value) && Number(value) >= 1);

    if (!isValidYear(yearFrom) || !isValidYear(yearTo)) {
        return 'Yıl 1 ile 9999 arasında olmalıdır.';
    }

    if (yearFrom !== '' && yearTo !== '' && Number(yearFrom) > Number(yearTo)) {
        return 'Başlangıç yılı bitiş yılından büyük olamaz.';
    }

    return '';
}
