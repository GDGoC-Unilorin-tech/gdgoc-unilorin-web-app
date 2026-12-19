import express from "express";
import type { Express } from "express";
import cors from "cors";
import { routes } from "./routes/index.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

export const app: Express = express();

const allowedOrigins = (process.env.WEB_ORIGIN || "http://localhost:4000")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Requests with no Origin header (PowerShell, curl, server-to-server) pass through
      if (!origin || allowedOrigins.includes(origin))
        return callback(null, true);
      callback(null, false); // browser will block it
    },
    credentials: true,
  }),
);
app.use(express.json());
app.use("/api", routes);
app.use(notFound);
app.use(errorHandler);

export default app;
