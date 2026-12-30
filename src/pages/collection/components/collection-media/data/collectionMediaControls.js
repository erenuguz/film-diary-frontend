import catalogSortGroups from '@/features/catalog/data/catalogSortGroups';

export const collectionMediaTypes = [
    {value: 'all', label: 'Tümü'},
    {value: 'movie', label: 'Filmler'},
    {value: 'series', label: 'Diziler'},
];

export const collectionSortGroups = [
    ...catalogSortGroups.map((group) =>
        group.title === 'Popülerlik'
            ? {
                ...group,
                note: 'Bu liste için popülerlik verisi kullanılmıyor.',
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
