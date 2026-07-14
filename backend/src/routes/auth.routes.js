import { Router } from "express";
import { signup, login, me } from "../controllers/auth.controller.js";
import { validateBody } from "../middleware/validate.js";
import { signupSchema, loginSchema } from "../validators/auth.validator.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/signup", validateBody(signupSchema), signup);
router.post("/login", validateBody(loginSchema), login);
router.get("/me", requireAuth, me);

export default router;
