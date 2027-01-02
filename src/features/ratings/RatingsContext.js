import {createContext} from 'react';

export const RatingsContext = createContext(null);

export function ratingKey(mediaType, tmdbId) {
    return `${mediaType}:${tmdbId}`;
}
