export interface MflixService {
    getImdbLessThanTomatoes: () => Promise<any[]>;
    getRussianOnly: () => Promise<any[]>;
    getActionAndComedy: () => Promise<any[]>;
    getTopAwardsWinsTitles: (limit: number) => Promise<any[]>;
    group2010ByImdbRating: () => Promise<any[]>;
}
