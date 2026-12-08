import {
    searchMovies,
    searchSeries,
    getMovieGenres,
    getSeriesGenres,
    discoverMovies,
    discoverSeries,
} from '@/features/catalog/api/catalogApi';

import {toMovie} from '@/features/catalog/mappers/movieMapper';
import {toSeries} from '@/features/catalog/mappers/seriesMapper';

const discoverData = {
    movie: {
        title: 'Filmler',
        contentLabel: 'film',
        loadPage: discoverMovies,
        searchPage: searchMovies,
        mapItem: toMovie,
        loadGenres: getMovieGenres,
    },
    series: {
        title: 'Diziler',
        contentLabel: 'dizi',
        loadPage: discoverSeries,
        searchPage: searchSeries,
        mapItem: toSeries,
        loadGenres: getSeriesGenres,
    },
};

export default discoverData;
