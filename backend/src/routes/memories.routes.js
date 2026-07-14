import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { listMemories, createMemory } from "../controllers/memories.controller.js";
import { createMemorySchema } from "../validators/memory.validator.js";

// mergeParams so :circleId from the parent router (/circles/:circleId) is visible here
const router = Router({ mergeParams: true });
router.use(requireAuth);

router.get("/", listMemories);
router.post("/", validateBody(createMemorySchema), createMemory);

export default router;
