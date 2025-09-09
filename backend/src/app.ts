import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { limiter } from "./middleware/rateLimiter";
import userRoutes from "./routes/userRoutes";
import cacheRoutes from "./routes/cacheRoutes";

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(limiter);

app.use("/users", userRoutes);
app.use("/cache", cacheRoutes);

export default app;
