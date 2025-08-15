import express from "express";
import { moviesRouter } from "./moviesRouter.ts";

export const apiRouter = express.Router();
apiRouter.use("/movies", moviesRouter);
