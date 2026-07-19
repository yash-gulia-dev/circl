import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { createCheckIn, getTodayCheckIn } from "../controllers/checkins.controller.js";
import { createCheckInSchema } from "../validators/checkin.validator.js";


const router = Router({ mergeParams: true });
router.use(requireAuth);

router.get("/today", getTodayCheckIn);
router.post("/", validateBody(createCheckInSchema), createCheckIn);



export default router;
