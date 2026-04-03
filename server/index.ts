import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  handleSignup,
  handleLogin,
  handleGetCurrentUser,
  initDemoUsers,
} from "./routes/auth";
import {
  handleAddScore,
  handleGetScores,
  handleDeleteScore,
} from "./routes/scores";
import {
  handleGetCharities,
  handleGetCharity,
  handleCreateCharity,
} from "./routes/charities";
import {
  handleGetSubscription,
  handleCreateSubscription,
  handleCancelSubscription,
  initDemoSubscription,
} from "./routes/subscriptions";

export function createServer() {
  const app = express();

  // Initialize demo data
  initDemoUsers();
  initDemoSubscription();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Auth routes
  app.post("/api/auth/signup", handleSignup);
  app.post("/api/auth/login", handleLogin);
  app.get("/api/auth/me", handleGetCurrentUser);

  // Golf Scores routes
  app.post("/api/scores", handleAddScore);
  app.get("/api/scores", handleGetScores);
  app.delete("/api/scores/:scoreId", handleDeleteScore);

  // Charities routes
  app.get("/api/charities", handleGetCharities);
  app.get("/api/charities/:id", handleGetCharity);
  app.post("/api/charities", handleCreateCharity);

  // Subscriptions routes
  app.get("/api/subscriptions/current", handleGetSubscription);
  app.post("/api/subscriptions", handleCreateSubscription);
  app.post("/api/subscriptions/cancel", handleCancelSubscription);

  return app;
}
