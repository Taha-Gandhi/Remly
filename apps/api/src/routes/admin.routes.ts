import { Router } from "express";
import { supabaseAdmin } from "../config/supabase.js";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.js";

export const adminRouter = Router();

adminRouter.use(requireAuth);

async function isAdmin(userId: string | undefined) {
  if (!userId) return false;
  const { data } = await supabaseAdmin.from("admins").select("user_id").eq("user_id", userId).maybeSingle();
  return Boolean(data);
}

adminRouter.get("/reports", async (req: AuthenticatedRequest, res, next) => {
  try {
    if (!(await isAdmin(req.user?.id))) return res.status(403).json({ error: "Admin access required" });
    const { data, error } = await supabaseAdmin.from("reports").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return res.json({ reports: data });
  } catch (error) {
    return next(error);
  }
});
