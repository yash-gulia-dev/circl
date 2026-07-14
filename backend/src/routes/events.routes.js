import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { upcomingEvents, createEvent } from "../controllers/events.controller.js";
import { createEventSchema } from "../validators/event.validator.js";

const router = Router();
router.use(requireAuth);

router.get("/upcoming", upcomingEvents);
router.post("/", validateBody(createEventSchema), createEvent);

export default router;
