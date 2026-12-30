const settingsSections = [
    {path: 'account', label: 'Hesap Ayarları'},
    {path: 'security', label: 'Güvenlik'},
    {path: 'appearance', label: 'Görünüm'},
    {
        path: 'privacy',
        label: 'Gizlilik',
        groups: [
            {
                title: 'Profil ve koleksiyon',
                options: [
                    {label: 'Profil görünürlüğü', description: 'Profilini kimlerin görebileceğini seç.', action: 'Seç'},
                    {label: 'Favorileri profilde göster', description: 'Favori film ve dizilerini profilinde görünür yap.'},
                    {label: 'İzleme listesini profilde göster', description: 'İzlemek için kaydettiğin içerikleri profilinde göster.'},
                    {label: 'Yeni listelerin görünürlüğü', description: 'Yeni listelerin varsayılan paylaşım ayarını belirle.', action: 'Seç'},
                    {label: 'İzleme etkinliğini profilde göster', description: 'Son izlediğin ve puanladığın içeriklerin görünürlüğünü yönet.'},
                ],
            },
            {
                title: 'Öneriler',
                options: [
                    {label: 'Kişiselleştirilmiş öneriler', description: 'Favorilerin ve listelerinle film ve dizi önerilerini kişiselleştir.'},
                ],
            },
        ],
    },
    {
        path: 'notifications',
        label: 'Bildirimler',
        groups: [
            {
                title: 'Film ve dizi bildirimleri',
                options: [
                    {label: 'İzleme listesi hatırlatmaları', description: 'Kaydettiğin bir içerik yayına girdiğinde haber al.'},
                    {label: 'Yeni sezon hatırlatmaları', description: 'Takip ettiğin dizilerin yeni sezonlarından haber al.'},
                    {label: 'Grup davetleri', description: 'Bir izleme grubuna davet edildiğinde bildirim al.'},
                ],
            },
            {
                title: 'E-posta bildirimleri',
                options: [
                    {label: 'Haftalık öneri özeti', description: 'Film ve dizi önerilerini haftalık e-postayla al.'},
                    {label: 'Ürün duyuruları', description: 'Film Diary’deki yeni özelliklerden haberdar ol.'},
                ],
            },
        ],
    },
    {path: 'session', label: 'Oturum'},
    {
        path: 'data',
        label: 'Veri ve Hesap',
        groups: [
            {
                title: 'Veri yönetimi',
                options: [
                    {label: 'Verilerimi indir', description: 'Favorilerini, izleme listeni ve özel listelerini dışa aktar.', action: 'Dışa aktar'},
                    {label: 'Öneri geçmişini temizle', description: 'Önerileri kişiselleştirmek için kullanılan geçmişi sil.', action: 'Temizle'},
                ],
            },
            {
                title: 'Hesap işlemleri',
                options: [
                    {label: 'Hesabı sil', description: 'Hesabını ve ona bağlı koleksiyon verilerini kalıcı olarak sil.', action: 'Hesabı sil'},
                ],
            },
        ],
    },
];

export default settingsSections;
