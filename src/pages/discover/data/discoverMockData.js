const discoverMockData = {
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
    series: [
        {
            id: 'dark',
            title: 'Dark',
            years: '2017–2020',
            rating: 8.7,
            genres: ['Bilim Kurgu', 'Gizem'],
            posterUrl: '',
            description:
                'Küçük bir kasabada yaşanan kayıplar, ailelerin geçmişlerini ve zamanın ötesine uzanan sırlarını ortaya çıkarır.',
            seasons: 3,
            episodes: 26,
            episodeDuration: '45–60 dk',
        },
        {
            id: 'breaking-bad',
            title: 'Breaking Bad',
            years: '2008–2013',
            rating: 9.5,
            genres: ['Dram', 'Suç', 'Gerilim'],
            posterUrl: '',
            description:
                'Bir kimya öğretmeninin ailesinin geleceğini güvenceye alma çabası, onu giderek tehlikeli bir dünyaya sürükler.',
            seasons: 5,
            episodes: 62,
            episodeDuration: '45–60 dk',
        },
        {
            id: 'severance',
            title: 'Severance',
            years: '2022–Devam ediyor',
            rating: 8.5,
            genres: ['Bilim Kurgu', 'Dram', 'Gizem'],
            posterUrl: '',
            description:
                'Çalışanların iş ve özel hayat anılarının birbirinden ayrıldığı bir şirkette, bu düzenin ardındaki sırlar sorgulanmaya başlar.',
        },
    ],
    activeFilters: [
        {id: 'genre-science-fiction', label: 'Bilim Kurgu'},
        {id: 'year-from', label: '2020 ve sonrası'},
    ],
};

export default discoverMockData;
