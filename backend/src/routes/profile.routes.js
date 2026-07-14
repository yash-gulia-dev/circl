import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import {
  getProfile,
  updateProfile,
  listImportantDates,
  addImportantDate,
  removeImportantDate,
} from "../controllers/profile.controller.js";
import { updateProfileSchema, importantDateSchema } from "../validators/profile.validator.js";

const router = Router();
router.use(requireAuth);

router.get("/", getProfile);
router.patch("/", validateBody(updateProfileSchema), updateProfile);
router.get("/important-dates", listImportantDates);
router.post("/important-dates", validateBody(importantDateSchema), addImportantDate);
router.delete("/important-dates/:id", removeImportantDate);

export default router;
