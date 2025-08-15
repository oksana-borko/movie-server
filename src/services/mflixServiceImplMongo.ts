import { MovieModel } from "../model/MovieMongooseModel.ts";
import { MflixService } from "./mflixService.ts";

export class MflixServiceImplMongo implements MflixService {
    // 1) imdb.rating < tomatoes.viewer.rating
    async getImdbLessThanTomatoes() {
        return MovieModel.find(
            {
                $expr: {
                    $lt: [
                        { $ifNull: ["$imdb.rating", -1] },
                        { $ifNull: ["$tomatoes.viewer.rating", -1] }
                    ]
                }
            },
            { title: 1, "imdb.rating": 1, "tomatoes.viewer.rating": 1 }
        )
            .limit(200)
            .lean()
            .exec();
    }

    // 2) Only Russian language (array equals ["Russian"])
    async getRussianOnly() {
        return MovieModel.find(
            {
                $expr: { $setEquals: ["$languages", ["Russian"]] }
            },
            { title: 1, languages: 1, year: 1 }
        )
            .limit(200)
            .lean()
            .exec();
    }

    // 3) Genres contain both Action and Comedy
    async getActionAndComedy() {
        return MovieModel.find(
            { genres: { $all: ["Action", "Comedy"] } },
            { title: 1, genres: 1, year: 1 }
        )
            .limit(200)
            .lean()
            .exec();
    }

    // 4) Titles of N movies with maximal awards.wins
    async getTopAwardsWinsTitles(limit: number) {
        return MovieModel.aggregate([
            { $addFields: { wins: { $ifNull: ["$awards.wins", 0] } } },
            { $sort: { wins: -1, title: 1 } },
            { $limit: limit },
            { $project: { _id: 0, title: 1, wins: 1 } }
        ]).exec();
    }

    // 5) 2010 movies grouped by imdb.rating with titles for each rating
    async group2010ByImdbRating() {
        return MovieModel.aggregate([
            { $match: { year: 2010 } },
            // Stable title order before grouping
            { $sort: { title: 1 } },
            {
                $group: {
                    _id: "$imdb.rating",
                    titles: { $push: "$title" },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: -1 } }
        ]).exec();
    }
}

export const mflixServiceMongo = new MflixServiceImplMongo();
