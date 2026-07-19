import { prisma } from "../lib/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { logActivity } from "../services/activity.service.js";

function todayUTC() {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

// POST /checkins  { mood, note }
// One per calendar day — enforced by the DB's unique(userId, day).
export const createCheckIn = asyncHandler(async (req, res) => {
  const { circleId } = req.params;
  const { mood, note } = req.body;
  const day = todayUTC();

  // Check if user has already checked in to THIS circle today
  const existing = await prisma.checkIn.findUnique({
    where: {
      userId_circleId_day: {
        userId: req.userId,
        circleId,
        day,
      },
    },
  });

  if (existing) {
    throw ApiError.conflict(
      "You've already checked in to this circle today."
    );
  }

  const checkIn = await prisma.$transaction(async (tx) => {
    const created = await tx.checkIn.create({
      data: {
        userId: req.userId,
        circleId,
        mood,
        note,
        day,
      },
    });

    await logActivity(
      {
        actorId: req.userId,
        circleId,
        type: "checkin",
        message: note || `Feeling ${mood} today`,
      },
      tx
    );

    return created;
  });

  res.status(201).json(checkIn);
});

// GET /checkins/today
export const getTodayCheckIn = asyncHandler(async (req, res) => {
  const checkIn = await prisma.checkIn.findUnique({
    where: { userId_circleId_day: { userId: req.userId, circleId: req.params.circleId, day: todayUTC() } },
  });
  res.json(checkIn ?? null);
});
