import { Router } from "express";
import { z } from "zod";
import { supabaseAdmin } from "../config/supabase.js";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.js";

export const profileRouter = Router();

const profileUpdateSchema = z.object({
  username: z.string().regex(/^[a-zA-Z0-9_]{3,30}$/).optional(),
  display_name: z.string().min(1).max(80).optional(),
  bio: z.string().max(300).nullable().optional(),
  country: z.string().max(80).nullable().optional(),
  avatar_url: z.string().url().nullable().optional()
});

profileRouter.get("/me", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const { data, error } = await supabaseAdmin.from("profiles").select("*").eq("id", req.user?.id).single();
    if (error) throw error;
    res.json({ profile: data });
  } catch (error) {
    next(error);
  }
});

profileRouter.patch("/me", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const updates = profileUpdateSchema.parse(req.body);
    const { data, error } = await supabaseAdmin
      .from("profiles")
      .update(updates)
      .eq("id", req.user?.id)
      .select()
      .single();
    if (error) throw error;
    res.json({ profile: data });
  } catch (error) {
    next(error);
  }
});

profileRouter.get("/:username", async (req, res, next) => {
  try {
    const { data, error } = await supabaseAdmin
      .from("profiles")
      .select("*")
      .eq("username", req.params.username)
      .eq("is_banned", false)
      .single();
    if (error) throw error;
    res.json({ profile: data });
  } catch (error) {
    next(error);
  }
});
