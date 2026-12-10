export const categoryOptions = [
    {value: 'movie', label: 'Filmler'},
    {value: 'series', label: 'Diziler'},
];
export const sortOptions = [
    {value: 'popular', label: 'Popüler olanlar'},
    {value: 'rating', label: 'En yüksek puan'},
    {value: 'newest', label: 'En yeni çıkanlar'},
    {value: 'votes', label: 'En çok değerlendirilen'},
];

export const yearLimits = {min: 1888, max: new Date().getFullYear() + 5};
export const durationOptions = [
    {value: 'all', label: 'Tümü'},
    {value: 'short', label: '0–90 dk'},
    {value: 'medium', label: '91–120 dk'},
    {value: 'long', label: '120+ dk'},
];
export const languageOptions = [
    {value: '', label: 'Tümü'},
    {value: 'tr', label: 'Türkçe'},
    {value: 'en', label: 'İngilizce'},
];
export const otherLanguageOptions = [
    {value: 'fr', label: 'Fransızca'}, {value: 'de', label: 'Almanca'},
    {value: 'es', label: 'İspanyolca'}, {value: 'it', label: 'İtalyanca'},
    {value: 'ja', label: 'Japonca'}, {value: 'ko', label: 'Korece'},
    {value: 'hi', label: 'Hintçe'}, {value: 'zh', label: 'Çince'},
];
export const providerOptions = [
    {id: 8, name: 'Netflix', mark: 'N', brand: 'netflix'},
    {id: 119, name: 'Prime Video', mark: 'prime', brand: 'prime'},
    {id: 337, name: 'Disney+', mark: 'Disney+', brand: 'disney'},
    {id: 11, name: 'MUBI', mark: 'MUBI', brand: 'mubi'},
];
