import { Router } from "express";
import { z } from "zod";
import { supabaseAdmin } from "../config/supabase.js";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.js";

export const locationRouter = Router();

const locationCreateSchema = z.object({
  name: z.string().min(1).max(160),
  slug: z.string().min(3).max(180),
  category: z.string().min(1).max(80).default("place"),
  address: z.string().max(240).optional(),
  city: z.string().max(120).optional(),
  country: z.string().max(120).optional(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180)
});

locationRouter.get("/", async (req, res, next) => {
  try {
    const limit = Number(req.query.limit ?? 50);
    const { data, error } = await supabaseAdmin
      .from("locations")
      .select("*")
      .order("memory_count", { ascending: false })
      .limit(Math.min(limit, 100));
    if (error) throw error;
    res.json({ locations: data });
  } catch (error) {
    next(error);
  }
});

locationRouter.post("/", requireAuth, async (req, res, next) => {
  try {
    const payload = locationCreateSchema.parse(req.body);
    const { data, error } = await supabaseAdmin.from("locations").insert(payload).select().single();
    if (error) throw error;
    res.status(201).json({ location: data });
  } catch (error) {
    next(error);
  }
});

locationRouter.get("/:id", async (req, res, next) => {
  try {
    const { data, error } = await supabaseAdmin.from("locations").select("*").eq("id", req.params.id).single();
    if (error) throw error;
    res.json({ location: data });
  } catch (error) {
    next(error);
  }
});

locationRouter.get("/:id/memories", async (req, res, next) => {
  try {
    const { data, error } = await supabaseAdmin
      .from("memories")
      .select("*, media(*), profiles(username, display_name, avatar_url)")
      .eq("location_id", req.params.id)
      .eq("visibility", "public")
      .eq("is_hidden", false)
      .order("created_at", { ascending: false })
      .limit(30);
    if (error) throw error;
    res.json({ memories: data });
  } catch (error) {
    next(error);
  }
});

locationRouter.post("/:id/follow", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const { error } = await supabaseAdmin
      .from("location_followers")
      .upsert({ location_id: req.params.id, user_id: req.user?.id });
    if (error) throw error;
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

locationRouter.delete("/:id/follow", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const { error } = await supabaseAdmin
      .from("location_followers")
      .delete()
      .eq("location_id", req.params.id)
      .eq("user_id", req.user?.id);
    if (error) throw error;
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});
