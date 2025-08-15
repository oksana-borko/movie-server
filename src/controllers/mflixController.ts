import { Request, Response } from "express";
import { mflixServiceMongo as service } from "../services/mflixServiceImplMongo.ts";

export const getImdbLessThanTomatoes = async (req: Request, res: Response) => {
    const data = await service.getImdbLessThanTomatoes();
    res.json(data);
};

export const getRussianOnly = async (req: Request, res: Response) => {
    const data = await service.getRussianOnly();
    res.json(data);
};

export const getActionAndComedy = async (req: Request, res: Response) => {
    const data = await service.getActionAndComedy();
    res.json(data);
};

export const getTopAwardsWinsTitles = async (req: Request, res: Response) => {
    const limit = Math.max(1, Number(req.query.limit ?? 2));
    const data = await service.getTopAwardsWinsTitles(limit);
    // Return only titles (per homework requirement)
    res.json(data.map((d: any) => d.title));
};

export const group2010ByImdbRating = async (req: Request, res: Response) => {
    const data = await service.group2010ByImdbRating();
    res.json(data);
};
