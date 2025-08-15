import express, { Request, Response } from "express";
import morgan from "morgan";
import * as fs from "node:fs";
import { PORT } from "./config/mflixConfig.ts";
import { apiRouter } from "./routes/apiRouter.ts";
import { errorHandler } from "./errorHandler/errorHandler.ts";

export const launchServer = () => {
    const app = express();

    app.listen(PORT, () => console.log(`Server runs at http://localhost:${PORT}`));

    // Middleware
    app.use(express.json());
    app.use(morgan("dev"));
    const logStream = fs.createWriteStream("access.log", { flags: "a" });
    app.use(morgan("combined", { stream: logStream }));

    // Routes
    app.use("/api", apiRouter);

    // 404
    app.use((req: Request, res: Response) => {
        res.status(404).send("Page not found");
    });

    // Error handler
    app.use(errorHandler);
};
