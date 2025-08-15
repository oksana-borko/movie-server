import * as mongoose from "mongoose";
import { launchServer } from "./server.ts";
import { MONGO_URI } from "./config/mflixConfig.ts";

// Use sample_mflix explicitly (do not change your config file)
const DB_NAME = "sample_mflix";

mongoose
    .connect(MONGO_URI, { dbName: DB_NAME })
    .then(() => {
        console.log("MongoDB successfully connected");
        launchServer();
    })
    .catch((err) => {
        console.error("Mongo connection error:", err.message);
        process.exit(1);
    });
