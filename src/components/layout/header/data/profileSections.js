import collectionTabs from '@/features/collection/data/collectionTabs';

const profileSections = [
    {
        title: 'Koleksiyonum',
        items: collectionTabs,
    },
    {
        title: 'Hesabım',
        items: [
            {label: 'Profilim'},
            {label: 'Gruplarım'},
            {label: 'Hesap Ayarları'},
        ],
    },
];

export default profileSections;
