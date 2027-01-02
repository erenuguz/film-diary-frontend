import {
    durationOptions,
    languageOptions,
    otherLanguageOptions,
    providerOptions,
} from '../data/discoverOptions.js';

export function getActiveFilters(
    {query, selectedGenres, yearLabel, ratingLabel, duration, originalLanguage, providerIds, hideWatched},
    {changeQuery, removeGenre, clearYears, clearRatings, changeDuration, changeLanguage, toggleProvider, changeHideWatched},
) {
    const watchFilter = hideWatched ? [{
        id: 'hide-watched',
        label: 'İzlediklerimi gizle',
        onRemove: () => changeHideWatched(false),
    }] : [];

    const search = query.trim();
    if (search) {
        return [{id: 'query', label: `Arama: ${search}`, onRemove: () => changeQuery('')}, ...watchFilter];
    }

    return [
        ...watchFilter,
        ...selectedGenres.map(({id, name}) => ({
            id: `genre-${id}`,
            label: name,
            onRemove: () => removeGenre(id),
        })),
        ...(yearLabel ? [{id: 'years', label: yearLabel, onRemove: clearYears}] : []),
        ...(ratingLabel ? [{id: 'ratings', label: ratingLabel, onRemove: clearRatings}] : []),
        ...(duration !== 'all'
            ? [{
                  id: 'duration',
                  label: `Süre: ${durationOptions.find((option) => option.value === duration).label}`,
                  onRemove: () => changeDuration('all'),
              }]
            : []),
        ...(originalLanguage
            ? [{
                  id: 'language',
                  label: [...languageOptions, ...otherLanguageOptions].find(
                      (option) => option.value === originalLanguage
                  )?.label || originalLanguage,
                  onRemove: () => changeLanguage(''),
              }]
            : []),
        ...providerIds.map((id) => ({
            id: `provider-${id}`,
            label: providerOptions.find((provider) => provider.id === id)?.name,
            onRemove: () => toggleProvider(id),
        })),
    ];
}
