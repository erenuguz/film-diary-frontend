const featuredMoviesData = {
    title: 'Keşfedilecek Filmler',
    description: 'Bir sonraki izleme listen için yeni hikâyeler keşfet.',
    linkLabel: 'Tümünü Gör',
    linkHref: '/discover',

    movies: [
        {
            id: 'interstellar',
            title: 'Interstellar',
            year: 2014,
            rating: 8.7,
            genres: ['Bilim Kurgu', 'Dram'],
            posterUrl: '/images/posters/interstellar.jpg',
        },
        {
            id: 'arrival',
            title: 'Arrival',
            year: 2016,
            rating: 8.1,
            genres: ['Bilim Kurgu', 'Gizem'],
            posterUrl: '/images/posters/arrival.jpg',
        },
        {
            id: 'dune',
            title: 'Dune',
            year: 2021,
            rating: 8.0,
            genres: ['Bilim Kurgu', 'Macera'],
            posterUrl: '/images/posters/dune.jpg',
        },
        {
            id: 'inception',
            title: 'Inception',
            year: 2010,
            rating: 8.8,
            genres: ['Bilim Kurgu', 'Gerilim'],
            posterUrl: '/images/posters/inception.jpg',
        },
        {
            id: 'the-truman-show',
            title: 'The Truman Show',
            year: 1998,
            rating: 8.2,
            genres: ['Dram', 'Komedi'],
            posterUrl: '/images/posters/the-truman-show.jpg',
        },
    ],
};

export default featuredMoviesData;
