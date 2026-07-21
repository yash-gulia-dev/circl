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
import { getCircleActivity } from "../controllers/dashboard.controller.js";
import checkinsRouter  from "./checkins.routes.js";


const router = Router({ mergeParams: true }); // Because circleId belongs to the parent router
router.use(requireAuth);

router.get("/", listCircles);
router.post("/", validateBody(createCircleSchema), createCircle);
router.get("/:circleId/activity", getCircleActivity);
      router.get("/:circleId", getCircleById);
router.post("/:circleId/members", addMember);
router.use("/:circleId/checkins", checkinsRouter);

// nested resources — /circles/:circleId/memories, /circles/:circleId/messages
router.use("/:circleId/memories", memoriesRouter);
router.use("/:circleId/messages", chatRouter);

export default router; 
