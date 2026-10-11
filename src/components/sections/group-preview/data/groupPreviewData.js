const groupPreviewData = {
    title: 'Birlikte ne izlesek?',
    description:
        'Farklı zevkleri ortak bir seçimde buluştur. Film Diary’nin grup önerilerini örnek bir grup üzerinden keşfet.',

    group: {
        name: 'Cuma Film Kulübü',
        description: 'Üç arkadaş, üç farklı zevk, ortak bir film gecesi.',
        members: [
            {id: 'deniz', name: 'Deniz', genres: 'Bilim kurgu, macera'},
            {id: 'ece', name: 'Ece', genres: 'Dram, gizem'},
            {id: 'mert', name: 'Mert', genres: 'Gerilim, bilim kurgu'},
        ],
    },
    recommendation: {
        title: 'Arrival',
        year: 2016,
        genres: 'Bilim kurgu · Dram · Gizem',
        posterUrl: '/images/posters/arrival.jpg',
        description:
            'Bilim kurgu, dram ve gizemi buluşturan bir film; grubun farklı ilgi alanlarını bir araya getiren örnek bir seçim.',
    },
};

export default groupPreviewData;
