import { prisma } from "../lib/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { presenceFromLastActive } from "../utils/presence.js";
import { createNotification } from "../services/notification.service.js";

function otherUser(friendship, userId) {
  return friendship.userAId === userId ? friendship.userB : friendship.userA;
}

// GET /friends
export const listFriends = asyncHandler(async (req, res) => {
  const friendships = await prisma.friendship.findMany({
    where: { OR: [{ userAId: req.userId }, { userBId: req.userId }] },
    include: {
      userA: { select: { id: true, name: true, avatarUrl: true, lastActiveAt: true } },
      userB: { select: { id: true, name: true, avatarUrl: true, lastActiveAt: true } },
    },
  });

  const friends = friendships.map((f) => {
    const friend = otherUser(f, req.userId);
    return {
      id: friend.id,
      name: friend.name,
      avatarUrl: friend.avatarUrl,
      status: presenceFromLastActive(friend.lastActiveAt),
    };
  });

  res.json(friends);
});

// GET /friends/requests — incoming requests awaiting a response
export const listIncomingRequests = asyncHandler(async (req, res) => {
  const requests = await prisma.friendRequest.findMany({
    where: { receiverId: req.userId, status: "pending" },
    include: { sender: { select: { id: true, name: true, avatarUrl: true } } },
    orderBy: { createdAt: "desc" },
  });
  res.json(requests);
});

// POST /friends/requests  { userId }
export const sendFriendRequest = asyncHandler(async (req, res) => {
  const { userId: receiverId } = req.body;

  if (receiverId === req.userId) {
    throw ApiError.badRequest("You can't send a friend request to yourself.");
  }

  const alreadyFriends = await prisma.friendship.findFirst({
    where: {
      OR: [
        { userAId: req.userId, userBId: receiverId },
        { userAId: receiverId, userBId: req.userId },
      ],
    },
  });
  if (alreadyFriends) throw ApiError.conflict("You're already friends.");

  const request = await prisma.friendRequest.create({
    data: { senderId: req.userId, receiverId, status: "pending" },
  });

  await createNotification({
    userId: receiverId,
    type: "friend_request",
    message: "You have a new friend request.",
  });

  res.status(201).json(request);
});

// PATCH /friends/requests/:id/accept
export const acceptFriendRequest = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const request = await prisma.friendRequest.findUnique({ where: { id } });
  if (!request || request.receiverId !== req.userId) {
    throw ApiError.notFound("Friend request not found.");
  }
  if (request.status !== "pending") {
    throw ApiError.conflict("This request has already been handled.");
  }

  const [updated] = await prisma.$transaction([
    prisma.friendRequest.update({
      where: { id },
      data: { status: "accepted", respondedAt: new Date() },
    }),
    prisma.friendship.create({
      data: { userAId: request.senderId, userBId: request.receiverId },
    }),
  ]);

  res.json(updated);
});

// PATCH /friends/requests/:id/decline
export const declineFriendRequest = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const request = await prisma.friendRequest.findUnique({ where: { id } });
  if (!request || request.receiverId !== req.userId) {
    throw ApiError.notFound("Friend request not found.");
  }

  const updated = await prisma.friendRequest.update({
    where: { id },
    data: { status: "declined", respondedAt: new Date() },
  });
  res.json(updated);
});

// DELETE /friends/:id
export const removeFriend = asyncHandler(async (req, res) => {
  const { id: friendId } = req.params;

  const friendship = await prisma.friendship.findFirst({
    where: {
      OR: [
        { userAId: req.userId, userBId: friendId },
        { userAId: friendId, userBId: req.userId },
      ],
    },
  });
  if (!friendship) throw ApiError.notFound("Friendship not found.");

  await prisma.friendship.delete({ where: { id: friendship.id } });
  res.status(204).end();
});

// GET /friends/search?q=
export const searchUsers = asyncHandler(async (req, res) => {
  const q = (req.query.q ?? "").toString().trim();
  if (q.length < 2) return res.json([]);

  const users = await prisma.user.findMany({
    where: {
      id: { not: req.userId },
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { email: { contains: q, mode: "insensitive" } },
      ],
    },
    select: { id: true, name: true, avatarUrl: true },
    take: 10,
  });

  res.json(users);
});
