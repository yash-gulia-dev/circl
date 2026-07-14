import { prisma } from "../lib/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { getUpcomingEvents } from "../services/events.service.js";
import { assertCircleMember } from "../utils/assertCircleMember.js";

// GET /events/upcoming?days=7
export const upcomingEvents = asyncHandler(async (req, res) => {
  const days = Number(req.query.days) || 7;
  res.json(await getUpcomingEvents(req.userId, days));
});

// POST /events  { circleId?, title, type, date }
export const createEvent = asyncHandler(async (req, res) => {
  const { circleId, title, type, date } = req.body;

  if (circleId) {
    await assertCircleMember(circleId, req.userId);
  }

  const event = await prisma.event.create({
    data: { circleId, title, type, date, createdById: req.userId },
  });
  res.status(201).json(event);
});
