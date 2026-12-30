const sortGroups = [
    {title: 'Yıl', options: [
        {value: 'newest', label: 'Önce en yeni'},
        {value: 'oldest', label: 'Önce en eski'},
    ]},
    {title: 'Puan', options: [
        {value: 'rating', label: 'Önce en yüksek'},
        {value: 'rating-asc', label: 'Önce en düşük'},
    ]},
    {title: 'Popülerlik', options: [
        {value: 'popular', label: 'Tüm zamanlar'},
        {value: 'popular-week', label: 'Haftanın'},
    ]},
];

export default sortGroups;
