import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/error-handler.js";
import { adminRouter } from "./routes/admin.routes.js";
import { authRouter } from "./routes/auth.routes.js";
import { capsuleRouter } from "./routes/capsules.routes.js";
import { commentRouter } from "./routes/comments.routes.js";
import { locationRouter } from "./routes/locations.routes.js";
import { memoryRouter } from "./routes/memories.routes.js";
import { notificationRouter } from "./routes/notifications.routes.js";
import { profileRouter } from "./routes/profiles.routes.js";
import { reactionRouter } from "./routes/reactions.routes.js";
import { searchRouter } from "./routes/search.routes.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN === "*" ? true : env.CORS_ORIGIN }));
  app.use(express.json({ limit: "10mb" }));
  app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));

  app.get("/", (_req, res) => {
    res.json({
      service: "remly-api",
      status: "running",
      health: "/health"
    });
  });
  app.get("/health", (_req, res) => {
    res.json({ status: "ok", service: "remly-api" });
  });

  app.use("/auth", authRouter);
  app.use("/profiles", profileRouter);
  app.use("/locations", locationRouter);
  app.use("/memories/:memoryId/comments", commentRouter);
  app.use("/memories", memoryRouter);
  app.use("/comments", commentRouter);
  app.use("/reactions", reactionRouter);
  app.use("/notifications", notificationRouter);
  app.use("/search", searchRouter);
  app.use("/capsules", capsuleRouter);
  app.use("/admin", adminRouter);

  app.use(errorHandler);

  return app;
}
