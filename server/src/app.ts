import express, { type Application, type Request, type Response } from "express";
import cors from 'cors';
import { env } from "./config/env.ts";

/** Builds and configures the Express application (without starting the server). */
export const createApp = (): Application => {
  const app = express();

  app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));


  // Health check
  app.get('/health', (_req, res) => {
    res.json({ success: true, message: 'ok' });
  });

  // API routes
  // app.use('/api/v1', apiLimiter, apiRouter);
  app.get("/", (req: Request, res: Response) => {
    res.send("Hello, TypeScript + Express!");
  });

  return app;
};
