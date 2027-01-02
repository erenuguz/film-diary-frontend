import catalogSortGroups from '@/features/catalog/data/catalogSortGroups';

const watchedSortGroups = [
    {
        title: 'İzlenme tarihi',
        options: [
            {value: 'added-newest', label: 'Son izlenen'},
            {value: 'added-oldest', label: 'İlk izlenen'},
        ],
    },
    {
        title: 'Senin puanın',
        options: [
            {value: 'personal-rating', label: 'Önce en yüksek'},
            {value: 'personal-rating-asc', label: 'Önce en düşük'},
        ],
    },
    catalogSortGroups.find(({title}) => title === 'Yıl'),
];

export default watchedSortGroups;
