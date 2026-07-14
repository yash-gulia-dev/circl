import { prisma } from "../lib/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { assertCircleMember } from "../utils/assertCircleMember.js";

// GET /circles/:circleId/messages?before=<cursor>&limit=30
export const listMessages = asyncHandler(async (req, res) => {
  const { circleId } = req.params;
  const limit = Number(req.query.limit) || 30;
  await assertCircleMember(circleId, req.userId);

  const messages = await prisma.message.findMany({
    where: {
      circleId,
      ...(req.query.before ? { createdAt: { lt: new Date(req.query.before) } } : {}),
    },
    include: { sender: { select: { id: true, name: true, avatarUrl: true } } },
    orderBy: { createdAt: "desc" },
    take: limit,
  });

  res.json(messages.reverse());
});

// POST /circles/:circleId/messages  { content?, imageUrl? }
export const createMessage = asyncHandler(async (req, res) => {
  const { circleId } = req.params;
  const { content, imageUrl } = req.body;
  await assertCircleMember(circleId, req.userId);

  const message = await prisma.message.create({
    data: { circleId, senderId: req.userId, content, imageUrl },
    include: { sender: { select: { id: true, name: true, avatarUrl: true } } },
  });

  res.status(201).json(message);
});
