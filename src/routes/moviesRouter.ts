import express from "express";
import {
    getImdbLessThanTomatoes,
    getRussianOnly,
    getActionAndComedy,
    getTopAwardsWinsTitles,
    group2010ByImdbRating
} from "../controllers/mflixController.ts";

export const moviesRouter = express.Router();

moviesRouter.get("/imdb-lt-tomatoes", getImdbLessThanTomatoes);
moviesRouter.get("/lang/russian-only", getRussianOnly);
moviesRouter.get("/genres/action-comedy", getActionAndComedy);
moviesRouter.get("/awards/top-wins", getTopAwardsWinsTitles);
moviesRouter.get("/2010/ratings-group", group2010ByImdbRating);
