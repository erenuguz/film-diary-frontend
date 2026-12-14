function photo(id, width) {
    return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;
}

const scenes = [
    '1446776811953-b23d57bd21aa',
    '1619408506848-0122e6a8af04',
    '1419242902214-272b3f66ee7a',
    '1776931063267-e23de0a3f84a',
    '1473448912268-2022ce9509d8',
    '1519681393784-d120267933ba',
    '1470252649378-9c29740c9fa8',
].map((id) => photo(id, 640));

function gallery(labels, images) {
    return labels.map((title, index) => ({title, image: scenes[images[index]]}));
}

function suggestions(items, images) {
    return items.map(([title, caption, rating], index) => ({
        title, caption, rating, image: scenes[images[index]],
    }));
}

export const detailPreviewData = {
    movie: {
        facts: [
            ['Orijinal ad', 'The Distant Signal'], ['Dil', 'İngilizce'],
            ['Yapım yılı', '2024'], ['Tür', 'Bilim kurgu, Dram'],
            ['Süre', '112 dk'], ['Yaş sınırı', '13+'],
            ['Ülke', 'Birleşik Krallık'], ['Yapım şirketi', 'Kuzey Stüdyo'],
        ],
        media: gallery(['Fragman önizlemesi', 'İstasyona yaklaşırken', 'Gece göğü'], [0, 1, 2]),
        similar: suggestions([
            ['Uzak Yörünge', '2022', '8,2'], ['Sessiz Vadi', '2019', '7,8'],
            ['Gece Atlası', '2023', '8,0'], ['Kuzey Işığı', '2021', '7,5'],
            ['Dönüş Noktası', '2024', '8,4'],
        ], [2, 4, 0, 5, 1]),
        diary: {status: 'İzledim', score: '9', note: 'Son sahneyi tekrar izlemek istiyorum.'},
    },
    series: {
        facts: [
            ['Orijinal ad', 'The Edge of Town'], ['Dil', 'Türkçe'],
            ['Yayın yılları', '2021–2024'], ['Tür', 'Gizem, Dram'],
            ['Sezon', '3 sezon'], ['Ülke', 'Türkiye'],
            ['Bölüm', '24 bölüm'], ['Yapım şirketi', 'Kuzey Stüdyo'],
        ],
        media: gallery(['Fragman önizlemesi', 'Kasaba yolu', 'Gün doğumu'], [3, 4, 6]),
        similar: suggestions([
            ['Kasaba Dosyası', '2022–2024', '8,3'], ['Kayıp İz', '2020–2023', '8,1'],
            ['Son Durak', '2021–2025', '7,9'], ['Kıyı Hattı', '2024', '7,6'],
            ['Gece Nöbeti', '2023–2025', '8,5'],
        ], [3, 4, 6, 1, 5]),
        diary: {status: 'İzliyorum', score: '8', note: 'İlk sezona hafta sonu devam edeceğim.'},
        seasons: {
            count: 3, watched: 2, total: 24,
            episodes: [
                {title: 'Dönüş', code: 'S1B1', minutes: 48, image: scenes[3], watched: true},
                {title: 'Eski dosya', code: 'S1B2', minutes: 46, image: scenes[4], watched: true},
                {title: 'Kuzey yolu', code: 'S1B3', minutes: 51, image: scenes[6], watched: false},
            ],
        },
    },
};

export const reviewPreviews = [
    {
        author: 'geceperdesi',
        date: '2 Mar 2026',
        score: '9',
        text: 'Atmosferi ve karakterleri çok sevdim. Özellikle son sahne, anlatılan hikâyeyi baştan düşünmeme neden oldu.',
    },
    {author: 'sinemasever', date: '22 Nis 2026', score: '8', spoiler: true},
];
