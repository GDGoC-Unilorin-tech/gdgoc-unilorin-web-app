import express from "express";
import type { Express } from "express";
import cors from "cors";
import { routes } from "./routes/index.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

export const app: Express = express();

app.use(cors());
app.use(express.json());
app.use("/api", routes);
app.use(notFound);
app.use(errorHandler);

export default app;
