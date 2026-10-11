const heroData = {
    title: 'İzlediklerini hatırla. Birlikte ne izleyeceğinizi keşfet.',
    description:
        'Film ve dizi günlüğünü oluştur, izlemek istediklerini kaydet ve arkadaş grubunla ortak zevklerinize uygun önerileri keşfet.',

    actions: {
        discover: {
            label: 'Filmleri Keşfet',
            href: '/discover',
        },
        register: {
            label: 'Hesap Oluştur',
            href: '/register',
        },
    },

    posters: [
        {
            id: 'interstellar',
            title: 'Interstellar',
            posterUrl: '/images/posters/interstellar.jpg',
        },
        {
            id: 'arrival',
            title: 'Arrival',
            posterUrl: '/images/posters/arrival.jpg',
        },
        {
            id: 'dune',
            title: 'Dune',
            posterUrl: '/images/posters/dune.jpg',
        },
    ],
};

export default heroData;
