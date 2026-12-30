import catalogSortGroups from '@/features/catalog/data/catalogSortGroups';

export const favoriteMediaTypes = [
    {value: 'all', label: 'Tümü'},
    {value: 'movie', label: 'Filmler'},
    {value: 'series', label: 'Diziler'},
];

export const favoriteSortGroups = [
    ...catalogSortGroups.map((group) =>
        group.title === 'Popülerlik'
            ? {
                ...group,
                note: 'Favoriler için popülerlik verisi kullanılmıyor.',
                options: group.options.map((option) => ({...option, disabled: true})),
            }
            : group,
    ),
    {
        title: 'Eklenme Tarihi',
        options: [
            {value: 'added-newest', label: 'Son eklenen'},
            {value: 'added-oldest', label: 'İlk eklenen'},
        ],
    },
];
