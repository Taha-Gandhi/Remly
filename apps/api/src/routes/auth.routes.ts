import { Router } from "express";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.js";

export const authRouter = Router();

authRouter.get("/session", requireAuth, (req: AuthenticatedRequest, res) => {
  res.json({ user: req.user });
});
