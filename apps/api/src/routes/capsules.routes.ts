import { Router } from "express";
import { z } from "zod";
import { supabaseAdmin } from "../config/supabase.js";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.js";

export const capsuleRouter = Router();

const capsuleSchema = z.object({
  location_id: z.string().uuid(),
  title: z.string().min(1).max(140),
  body: z.string().max(5000).optional(),
  visibility: z.enum(["private", "public", "friends", "location"]).default("public"),
  open_at: z.string().datetime().optional(),
  open_after_visitors: z.number().int().positive().optional(),
  open_when_visited: z.boolean().default(false)
});

capsuleRouter.get("/", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const { data, error } = await supabaseAdmin
      .from("time_capsules")
      .select("*, locations(name, city, country)")
      .or(`visibility.eq.public,user_id.eq.${req.user?.id}`)
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) throw error;
    res.json({ capsules: data });
  } catch (error) {
    next(error);
  }
});

capsuleRouter.post("/", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const payload = capsuleSchema.parse(req.body);
    const { data, error } = await supabaseAdmin
      .from("time_capsules")
      .insert({ ...payload, user_id: req.user?.id })
      .select()
      .single();
    if (error) throw error;
    res.status(201).json({ capsule: data });
  } catch (error) {
    next(error);
  }
});

capsuleRouter.post("/:id/unlock", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const { data, error } = await supabaseAdmin
      .from("capsule_unlocks")
      .upsert({ capsule_id: req.params.id, user_id: req.user?.id })
      .select()
      .single();
    if (error) throw error;
    res.json({ unlock: data });
  } catch (error) {
    next(error);
  }
});
