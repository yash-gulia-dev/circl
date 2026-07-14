import { prisma } from "../lib/prisma.js";
import { ApiError } from "./ApiError.js";

export async function assertCircleMember(circleId, userId) {
  const membership = await prisma.circleMembership.findUnique({
    where: { userId_circleId: { userId, circleId } },
  });
  if (!membership) throw ApiError.forbidden("You're not a member of this circle.");
  return membership;
}
