import { prisma } from "../lib/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { getUserCheckInStreak } from "../services/streak.service.js";
import { getUpcomingEvents } from "../services/events.service.js";

// GET /dashboard/stats
export const getStats = asyncHandler(async (req, res) => {
  const userId = req.userId;

  const [circleCount, memoryCount, currentStreak, upcoming] = await Promise.all([
    prisma.circleMembership.count({ where: { userId } }),
    prisma.memory.count({ where: { circle: { memberships: { some: { userId } } } } }),
    getUserCheckInStreak(userId),
    getUpcomingEvents(userId, 7),
  ]);

  res.json({
    circleCount,
    memoryCount,
    currentStreak,
    upcomingEventCount: upcoming.length,
  });
});

// GET /dashboard/activity?limit=5
export const getRecentActivity = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 5;

  const activities = await prisma.activity.findMany({
    where: { circle: { memberships: { some: { userId: req.userId } } } },
    include: { actor: { select: { id: true, name: true, avatarUrl: true } } },
    orderBy: { createdAt: "desc" },
    take: limit,
  });

  res.json(
    activities.map((a) => ({
      id: a.id,
      type: a.type,
      actor: a.actor,
      message: a.message,
      thumbnailUrl: a.metadata?.thumbnailUrl ?? null,
      createdAt: a.createdAt.toISOString(),
    }))
  );
});

export const getCircleActivity = asyncHandler(async (req, res) => {
  const { circleId } = req.params;
  const limit = Number(req.query.limit) || 10;

  const activities = await prisma.activity.findMany({
    where: {
      circleId,
      circle: {
        memberships: {
          some: {
            userId: req.userId,
          },
        },
      },
    },
    include: {
      actor: {
        select: {
          id: true,
          name: true,
          avatarUrl: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
    take: limit,
  });

  res.json(
    activities.map((a) => ({
      id: a.id,
      type: a.type,
      actor: a.actor,
      message: a.message,
      thumbnailUrl: a.metadata?.thumbnailUrl ?? null,
      createdAt: a.createdAt.toISOString(),
    }))
  );
});
