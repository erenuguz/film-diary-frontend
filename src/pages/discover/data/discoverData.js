import {
    getPopularMovies,
    getPopularSeries,
    searchMovies,
    searchSeries,
} from '@/features/catalog/api/catalogApi';

import {toMovie} from '@/features/catalog/mappers/movieMapper';
import {toSeries} from '@/features/catalog/mappers/seriesMapper';

const discoverData = {
    movie: {
        title: 'Filmler',
        contentLabel: 'film',
        loadPage: getPopularMovies,
        searchPage: searchMovies,
        mapItem: toMovie,
    },
    series: {
        title: 'Diziler',
        contentLabel: 'dizi',
        loadPage: getPopularSeries,
        searchPage: searchSeries,
        mapItem: toSeries,
    },
};

export default discoverData;