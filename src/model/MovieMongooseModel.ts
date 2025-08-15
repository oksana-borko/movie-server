import * as mongoose from "mongoose";

// Minimal schema for fields being queried; strict:false allows extra fields from sample_mflix
const MovieSchema = new mongoose.Schema(
    {
        title: String,
        year: Number,
        languages: [String],
        genres: [String],
        imdb: {
            rating: Number,
            votes: Number,
            id: Number
        },
        tomatoes: {
            viewer: {
                rating: Number,
                numReviews: Number,
                meter: Number
            }
        },
        awards: {
            wins: Number,
            nominations: Number,
            text: String
        }
    },
    { collection: "movies", strict: false }
);

export const MovieModel = mongoose.model("Movie", MovieSchema, "movies");
