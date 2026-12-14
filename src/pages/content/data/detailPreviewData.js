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

function suggestions(items, images) {
    return items.map(([title, caption, rating], index) => ({
        title, caption, rating, image: scenes[images[index]],
    }));
}

export const detailPreviewData = {
    movie: {
        similar: suggestions([
            ['Uzak Yörünge', '2022', '8,2'], ['Sessiz Vadi', '2019', '7,8'],
            ['Gece Atlası', '2023', '8,0'], ['Kuzey Işığı', '2021', '7,5'],
            ['Dönüş Noktası', '2024', '8,4'],
        ], [2, 4, 0, 5, 1]),
        diary: {status: 'İzledim', score: '9', note: 'Son sahneyi tekrar izlemek istiyorum.'},
    },
    series: {
        similar: suggestions([
            ['Kasaba Dosyası', '2022–2024', '8,3'], ['Kayıp İz', '2020–2023', '8,1'],
            ['Son Durak', '2021–2025', '7,9'], ['Kıyı Hattı', '2024', '7,6'],
            ['Gece Nöbeti', '2023–2025', '8,5'],
        ], [3, 4, 6, 1, 5]),
        diary: {status: 'İzliyorum', score: '8', note: 'İlk sezona hafta sonu devam edeceğim.'},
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
