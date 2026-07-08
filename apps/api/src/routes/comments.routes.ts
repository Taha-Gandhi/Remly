import { Router, type Request } from "express";
import { z } from "zod";
import { supabaseAdmin } from "../config/supabase.js";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.js";

export const commentRouter = Router({ mergeParams: true });

const commentSchema = z.object({
  body: z.string().min(1).max(2000),
  parent_comment_id: z.string().uuid().optional()
});

commentRouter.get("/", async (req: Request<{ memoryId: string }>, res, next) => {
  try {
    const { data, error } = await supabaseAdmin
      .from("comments")
      .select("*, profiles(username, display_name, avatar_url)")
      .eq("memory_id", req.params.memoryId)
      .order("created_at", { ascending: true });
    if (error) throw error;
    res.json({ comments: data });
  } catch (error) {
    next(error);
  }
});

commentRouter.post("/", requireAuth, async (req: AuthenticatedRequest & Request<{ memoryId: string }>, res, next) => {
  try {
    const payload = commentSchema.parse(req.body);
    const { data, error } = await supabaseAdmin
      .from("comments")
      .insert({ ...payload, memory_id: req.params.memoryId, user_id: req.user?.id })
      .select()
      .single();
    if (error) throw error;
    res.status(201).json({ comment: data });
  } catch (error) {
    next(error);
  }
});

commentRouter.delete("/:id", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const { error } = await supabaseAdmin.from("comments").delete().eq("id", req.params.id).eq("user_id", req.user?.id);
    if (error) throw error;
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});
