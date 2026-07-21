import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { listMessages, createMessage } from "../controllers/chat.controller.js";
import { createMessageSchema } from "../validators/message.validator.js";

const router = Router({ mergeParams: true });

router.use(requireAuth);

router.get("/", listMessages);
router.post("/", validateBody(createMessageSchema), createMessage);

export default router;