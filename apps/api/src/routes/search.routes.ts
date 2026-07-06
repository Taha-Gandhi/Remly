import { Router } from "express";
import { supabaseAdmin } from "../config/supabase.js";

export const searchRouter = Router();

searchRouter.get("/", async (req, res, next) => {
  try {
    const query = String(req.query.q ?? "").trim();

    if (query.length < 2) {
      return res.json({ locations: [], profiles: [], memories: [] });
    }

    const [locations, profiles, memories] = await Promise.all([
      supabaseAdmin.from("locations").select("*").ilike("name", `%${query}%`).limit(10),
      supabaseAdmin.from("profiles").select("username, display_name, avatar_url, bio").ilike("username", `%${query}%`).limit(10),
      supabaseAdmin.from("memories").select("id, title, mood, created_at").ilike("title", `%${query}%`).eq("visibility", "public").limit(10)
    ]);

    if (locations.error) throw locations.error;
    if (profiles.error) throw profiles.error;
    if (memories.error) throw memories.error;

    return res.json({
      locations: locations.data,
      profiles: profiles.data,
      memories: memories.data
    });
  } catch (error) {
    next(error);
  }
});
