import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import {
  listCircles,
  getCircleById,
  createCircle,
  addMember,
} from "../controllers/circles.controller.js";
import { createCircleSchema } from "../validators/circle.validator.js";
import memoriesRouter from "./memories.routes.js";
import chatRouter from "./chat.routes.js";

const router = Router();
router.use(requireAuth);

router.get("/", listCircles);
router.post("/", validateBody(createCircleSchema), createCircle);
router.get("/:id", getCircleById);
router.post("/:id/members", addMember);

// nested resources — /circles/:circleId/memories, /circles/:circleId/messages
router.use("/:circleId/memories", memoriesRouter);
router.use("/:circleId/messages", chatRouter);

export default router;
