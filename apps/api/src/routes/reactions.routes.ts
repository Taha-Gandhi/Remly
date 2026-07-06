import { Router } from "express";
import { z } from "zod";
import { supabaseAdmin } from "../config/supabase.js";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.js";

export const reactionRouter = Router();

const reactionSchema = z.object({
  type: z.enum(["like", "love", "wow", "cry", "inspire"])
});

reactionRouter.put("/memory/:memoryId", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const payload = reactionSchema.parse(req.body);
    const { data, error } = await supabaseAdmin
      .from("reactions")
      .upsert({ memory_id: req.params.memoryId, user_id: req.user?.id, type: payload.type }, { onConflict: "memory_id,user_id" })
      .select()
      .single();
    if (error) throw error;
    res.json({ reaction: data });
  } catch (error) {
    next(error);
  }
});

reactionRouter.delete("/memory/:memoryId", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const { error } = await supabaseAdmin
      .from("reactions")
      .delete()
      .eq("memory_id", req.params.memoryId)
      .eq("user_id", req.user?.id);
    if (error) throw error;
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});
