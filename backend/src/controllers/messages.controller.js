// src/controllers/message.controller.js

import { prisma } from "../lib/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { getIO } from "../socket.js";

export const createMessage = asyncHandler(async (req, res) => {
  const { circleId, content } = req.body;

  if (!circleId || !content?.trim()) {
    throw ApiError.badRequest("Circle ID and message content are required.");
  }

  // Ensure the sender belongs to this circle
  const membership = await prisma.circleMembership.findUnique({
    where: {
      userId_circleId: {
        userId: req.userId,
        circleId,
      },
    },
  });

  if (!membership) {
    throw ApiError.forbidden("You are not a member of this circle.");
  }

  const message = await prisma.message.create({
    data: {
      circleId,
      senderId: req.userId,
      content: content.trim(),
    },
    include: {
      sender: {
        select: {
          id: true,
          username: true,
          profilePicture: true,
        },
      },
    },
  });

  // Broadcast to everyone currently viewing this circle
  getIO().to(circleId).emit("new-message", message);

  res.status(201).json(message);
});

export const getMessages = asyncHandler(async (req, res) => {
  const { circleId } = req.params;

  const membership = await prisma.circleMembership.findUnique({
    where: {
      userId_circleId: {
        userId: req.userId,
        circleId,
      },
    },
  });

  if (!membership) {
    throw ApiError.forbidden("You are not a member of this circle.");
  }

  const messages = await prisma.message.findMany({
    where: {
      circleId,
    },
    include: {
      sender: {
        select: {
          id: true,
          username: true,
          profilePicture: true,
        },
      },
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  res.json(messages);
});