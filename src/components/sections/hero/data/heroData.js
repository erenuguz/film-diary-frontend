import {getPopularMovies} from '@/features/catalog/api/catalogApi';
import {toMovie} from '@/features/catalog/mappers/movieMapper';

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

    loadPosters: async () => {
        const data = await getPopularMovies(1);

        return data.items
            .map(toMovie)
            .filter((movie) => movie.posterUrl)
            .slice(0, 3);
    },
};

export default heroData;
