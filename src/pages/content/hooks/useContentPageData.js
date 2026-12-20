import {useState} from 'react';
import {useCardCredits} from '@/features/catalog/hooks/useCardCredits';
import {useMovieCollection} from '@/features/catalog/hooks/useMovieCollection';
import {useSeriesSeason} from '@/features/catalog/hooks/useSeriesSeason';
import {useSimilarContent} from '@/features/catalog/hooks/useSimilarContent';
import {useContentDetails} from './useContentDetails';

export function useContentPageData(contentType, tmdbId) {
    const {data: content, error} = useContentDetails(contentType, tmdbId);
    const {ref: summaryRef, credits, loading: creditsLoading, failed: creditsFailed} =
        useCardCredits(contentType, content?.id, Boolean(content));
    const similar = useSimilarContent(contentType, content?.id);
    const collection = useMovieCollection(content?.collectionId > 0 ? content.collectionId : null);

    const [seasonSelection, setSeasonSelection] = useState(null);
    const seriesId = contentType === 'series' ? content?.id : null;
    const seasons = seriesId ? content.seasons : [];
    const defaultSeason = seasons.find(({number}) => number > 0) ?? seasons[0];
    const selectedNumber = seasonSelection?.seriesId === seriesId
        ? seasonSelection?.number ?? defaultSeason?.number
        : defaultSeason?.number;
    const season = useSeriesSeason(seriesId, selectedNumber);

    return {
        content,
        error,
        summaryRef,
        leadNames: credits?.leadNames,
        cast: credits?.cast,
        providers: credits?.providers ?? [],
        creditsLoading,
        creditsFailed,
        similar,
        collection,
        season: {
            ...season,
            seasons,
            selectedNumber,
            onSeasonChange: (number) => setSeasonSelection({seriesId, number}),
        },
    };
}
