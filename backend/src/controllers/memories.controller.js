import { prisma } from "../lib/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { assertCircleMember } from "../utils/assertCircleMember.js";
import { logActivity } from "../services/activity.service.js";
import { notifyCircleMembers } from "../services/notification.service.js";

// GET /circles/:circleId/memories
export const listMemories = asyncHandler(async (req, res) => {
  const { circleId } = req.params;
  await assertCircleMember(circleId, req.userId);

  const memories = await prisma.memory.findMany({
    where: { circleId },
    include: { uploader: { select: { id: true, name: true, avatarUrl: true } } },
    orderBy: { createdAt: "desc" },
  });

  res.json(
    memories.map((m) => ({
      id: m.id,
      imageUrl: m.imageUrl,
      caption: m.caption,
      uploader: m.uploader,
      createdAt: m.createdAt.toISOString(),
    }))
  );
});

// POST /circles/:circleId/memories  { imageUrl, caption }
export const createMemory = asyncHandler(async (req, res) => {
  const { circleId } = req.params;
  const { imageUrl, caption } = req.body;
  await assertCircleMember(circleId, req.userId);

  const memory = await prisma.$transaction(async (tx) => {
    const created = await tx.memory.create({
      data: { circleId, uploaderId: req.userId, imageUrl, caption },
    });
    await logActivity(
      {
        actorId: req.userId,
        circleId,
        type: "memory",
        message: caption || "Uploaded a memory",
        metadata: { thumbnailUrl: imageUrl },
      },
      tx
    );
    await notifyCircleMembers(
      {
        circleId,
        excludeUserId: req.userId,
        type: "new_memory",
        message: "A new memory was added to your circle.",
      },
      tx
    );
    return created;
  });

  res.status(201).json(memory);
});
