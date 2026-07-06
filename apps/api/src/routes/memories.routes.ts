import { Router } from "express";
import { z } from "zod";
import { supabaseAdmin } from "../config/supabase.js";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.js";

export const memoryRouter = Router();

const memoryCreateSchema = z.object({
  location_id: z.string().uuid(),
  title: z.string().min(1).max(140),
  description: z.string().max(5000).optional(),
  mood: z.enum([
    "happy",
    "nostalgic",
    "romantic",
    "peaceful",
    "heartbreaking",
    "funny",
    "inspirational",
    "grateful",
    "excited",
    "adventurous",
    "hopeful",
    "proud"
  ]),
  tags: z.array(z.string().min(1).max(40)).default([]),
  visibility: z.enum(["public", "friends", "private"]).default("public"),
  is_anonymous: z.boolean().default(false),
  is_hidden: z.boolean().default(false),
  unlock_radius_meters: z.union([z.literal(10), z.literal(25), z.literal(50), z.literal(100)]).optional(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180)
});

memoryRouter.get("/", async (req, res, next) => {
  try {
    const sort = String(req.query.sort ?? "recent");
    const orderColumn = sort === "popular" ? "like_count" : sort === "viewed" ? "view_count" : "created_at";
    const { data, error } = await supabaseAdmin
      .from("memories")
      .select("*, media(*), locations(name, city, country), profiles(username, display_name, avatar_url)")
      .eq("visibility", "public")
      .eq("is_hidden", false)
      .order(orderColumn, { ascending: false })
      .limit(30);
    if (error) throw error;
    res.json({ memories: data });
  } catch (error) {
    next(error);
  }
});

memoryRouter.post("/", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const payload = memoryCreateSchema.parse(req.body);
    const { data, error } = await supabaseAdmin
      .from("memories")
      .insert({ ...payload, user_id: req.user?.id })
      .select()
      .single();
    if (error) throw error;
    res.status(201).json({ memory: data });
  } catch (error) {
    next(error);
  }
});

memoryRouter.get("/:id", async (req, res, next) => {
  try {
    const { data, error } = await supabaseAdmin
      .from("memories")
      .select("*, media(*), locations(*), profiles(username, display_name, avatar_url)")
      .eq("id", req.params.id)
      .single();
    if (error) throw error;
    res.json({ memory: data });
  } catch (error) {
    next(error);
  }
});

memoryRouter.patch("/:id", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const updates = memoryCreateSchema.partial().parse(req.body);
    const { data, error } = await supabaseAdmin
      .from("memories")
      .update(updates)
      .eq("id", req.params.id)
      .eq("user_id", req.user?.id)
      .select()
      .single();
    if (error) throw error;
    res.json({ memory: data });
  } catch (error) {
    next(error);
  }
});

memoryRouter.delete("/:id", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const { error } = await supabaseAdmin.from("memories").delete().eq("id", req.params.id).eq("user_id", req.user?.id);
    if (error) throw error;
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});
