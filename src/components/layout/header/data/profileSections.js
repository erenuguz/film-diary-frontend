import collectionTabs from '@/features/collection/data/collectionTabs';

const profileSections = [
    {
        title: 'Koleksiyonum',
        items: collectionTabs,
    },
    {
        title: 'Hesabım',
        items: [
            {label: 'Profilim', href: '/settings/account'},
            {label: 'Ayarlar', href: '/settings/appearance'},
        ],
    },
];

export default profileSections;
