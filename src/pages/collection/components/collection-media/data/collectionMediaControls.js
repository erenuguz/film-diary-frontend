import catalogSortGroups from '@/features/catalog/data/catalogSortGroups';

export const collectionMediaTypes = [
    {value: 'all', label: 'Tümü'},
    {value: 'movie', label: 'Filmler'},
    {value: 'series', label: 'Diziler'},
];

export const collectionSortGroups = [
    ...catalogSortGroups.filter(({title}) => title !== 'Popülerlik'),
    {
        title: 'Eklenme Tarihi',
        options: [
            {value: 'added-newest', label: 'Son eklenen'},
            {value: 'added-oldest', label: 'İlk eklenen'},
        ],
    },
];
