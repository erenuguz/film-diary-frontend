const resources = {
    movie: 'movies',
    series: 'series',
};

export function getCatalogResource(contentType) {
    if (!Object.hasOwn(resources, contentType)) {
        throw new Error(`Desteklenmeyen içerik türü: ${contentType}`);
    }

    return resources[contentType];
}
