import { prisma } from "../lib/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

function firstNameOf(fullName) {
  return fullName.split(" ")[0];
}

async function buildProfileResponse(user) {
  const [circleCount, memoryCount, friendCount] = await Promise.all([
    prisma.circleMembership.count({ where: { userId: user.id } }),
    prisma.memory.count({ where: { uploaderId: user.id } }),
    prisma.friendship.count({
      where: { OR: [{ userAId: user.id }, { userBId: user.id }] },
    }),
  ]);

  return {
    id: user.id,
    name: user.name,
    firstName: firstNameOf(user.name),
    avatarUrl: user.avatarUrl,
    bio: user.bio ?? "",
    birthday: user.birthday,
    anniversary: user.anniversary,
    memberSince: user.createdAt,
    stats: { circleCount, memoryCount, friendCount },
  };
}

// GET /profile
export const getProfile = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: req.userId } });
  res.json(await buildProfileResponse(user));
});

// PATCH /profile
export const updateProfile = asyncHandler(async (req, res) => {
  const user = await prisma.user.update({
    where: { id: req.userId },
    data: req.body,
  });
  res.json(await buildProfileResponse(user));
});

// GET /profile/important-dates
export const listImportantDates = asyncHandler(async (req, res) => {
  const dates = await prisma.importantDate.findMany({
    where: { userId: req.userId },
    orderBy: { date: "asc" },
  });
  res.json(dates);
});

// POST /profile/important-dates
export const addImportantDate = asyncHandler(async (req, res) => {
  const date = await prisma.importantDate.create({
    data: { ...req.body, userId: req.userId },
  });
  res.status(201).json(date);
});

// DELETE /profile/important-dates/:id
export const removeImportantDate = asyncHandler(async (req, res) => {
  const existing = await prisma.importantDate.findUnique({
    where: { id: req.params.id },
  });
  if (!existing || existing.userId !== req.userId) {
    throw ApiError.notFound("That date doesn't exist.");
  }
  await prisma.importantDate.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
