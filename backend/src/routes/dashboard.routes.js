import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { getStats, getRecentActivity } from "../controllers/dashboard.controller.js";

const router = Router();
router.use(requireAuth);

router.get("/stats", getStats);
router.get("/activity", getRecentActivity);

export default router;
