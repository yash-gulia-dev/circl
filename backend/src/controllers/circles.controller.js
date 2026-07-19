import { prisma } from "../lib/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { getCircleStreak } from "../services/streak.service.js";
import { logActivity } from "../services/activity.service.js";
import { notifyCircleMembers } from "../services/notification.service.js";
import { assertCircleMember as assertMember } from "../utils/assertCircleMember.js";

// GET /circles — every circle the current user belongs to
export const listCircles = asyncHandler(async (req, res) => {
const memberships = await prisma.circleMembership.findMany({
  where: { userId: req.userId },
  include: {
    circle: {
      include: {
        _count: {
          select: {
            memberships: true,
          },
        },
        memories: {
          orderBy: {
            createdAt: "desc",
          },
          take: 1,
        },
      },
    },
  },
  orderBy: { joinedAt: "desc" },
});
  const circles = await Promise.all(
    memberships.map(async ({ circle }) => ({
      id: circle.id,
      name: circle.name,
      type: circle.type,
      emoji: circle.emoji,
coverUrl: circle.memories[0]?.imageUrl ?? circle.coverUrl,
      memberCount: circle._count.memberships,
      streak: await getCircleStreak(circle.id),
    }))
  );

  res.json(circles);
});

// GET /circles/:id — full detail for the circle page
export const getCircleById = asyncHandler(async (req, res) => {
  const { circleId  } = req.params;
  await assertMember(circleId, req.userId); 

  const circle = await prisma.circle.findUnique({
    where: { id : circleId },
    include: {
      owner: { select: { id: true, name: true, avatarUrl: true } },
      memberships: {
        include: { user: { select: { id: true, name: true, avatarUrl: true } } },
      },
      _count: { select: { memories: true } },
      events: { where: { date: { gte: new Date() } }, orderBy: { date: "asc" }, take: 1 },
    },
  });
  if (!circle) throw ApiError.notFound("Circle not found.");

  res.json({
    id: circle.id,
    name: circle.name,
    type: circle.type,
    description: circle.description,
    emoji: circle.emoji,
coverUrl: circle.coverUrl,
    owner: circle.owner,
    members: circle.memberships.map((m) => ({ ...m.user, role: m.role })),
    memoryCount: circle._count.memories,
    streak: await getCircleStreak(circle.id),
    upcomingEvent: circle.events[0] ?? null,
  });
});

// POST /circles
export const createCircle = asyncHandler(async (req, res) => {
  const { name, type, description, emoji } = req.body;

  const circle = await prisma.$transaction(async (tx) => {
    const created = await tx.circle.create({
      data: { name, type, description, emoji, ownerId: req.userId },
    });
    await tx.circleMembership.create({
      data: { userId: req.userId, circleId: created.id, role: "owner" },
    });
    return created;
  });

  res.status(201).json(circle);
});

// POST /circles/:id/members  { userId }
// brilliant code honestly
export const addMember = asyncHandler(async (req, res) => {
  const { id: circleId } = req.params;
  const { userId: newMemberId } = req.body;

  await assertMember(circleId, req.userId);

  const membership = await prisma.$transaction(async (tx) => {
    const created = await tx.circleMembership.create({
      data: { userId: newMemberId, circleId },
    });
    await logActivity(
      { actorId: newMemberId, circleId, type: "joined_circle" },
      tx
    );
    await notifyCircleMembers(
      {
        circleId,
        excludeUserId: newMemberId,
        type: "joined_circle",
        message: "Someone joined your circle.",
      },
      tx
    );
    return created;
  });

  res.status(201).json(membership);
});
