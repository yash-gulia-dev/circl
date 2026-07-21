import { prisma } from "../lib/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { assertCircleMember as assertMember } from "../utils/assertCircleMember.js";
import { getIO } from "../socket.js";

// GET /circles/:circleId/messages
export const listMessages = asyncHandler(async (req, res) => {
  const { circleId } = req.params;

  await assertMember(circleId, req.userId);

  const messages = await prisma.message.findMany({
    where: {
      circleId,
    },
    include: {
      sender: {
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
    take: 50,
  });

  res.json(messages.reverse());
});

// POST /circles/:circleId/messages
export const createMessage = asyncHandler(async (req, res) => {
  const { circleId } = req.params;
  const { content } = req.body;
    
  await assertMember(circleId, req.userId);

const message = await prisma.message.create({
  data: {
    circleId,
    senderId: req.userId,
    content,
  },
  include: {
    sender: {
      select: {
        id: true,
        name: true,
        avatarUrl: true,
      },
    },
  },
});

const io = getIO();

io.to(circleId).emit("new-message", message);

res.status(201).json(message);
});
