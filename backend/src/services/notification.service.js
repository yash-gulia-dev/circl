import { prisma } from "../lib/prisma.js";

export async function createNotification({ userId, type, message }, tx = prisma) {
  return tx.notification.create({ data: { userId, type, message } });
}

/**
 * Notifies every member of a circle except `excludeUserId` (usually
 * the person who triggered the event, e.g. the uploader).
 */
export async function notifyCircleMembers(
  { circleId, excludeUserId, type, message },
  tx = prisma
) {
  const members = await tx.circleMembership.findMany({
    where: { circleId, userId: { not: excludeUserId } },
    select: { userId: true },
  });

  if (members.length === 0) return;

  await tx.notification.createMany({
    data: members.map((m) => ({ userId: m.userId, type, message })),
  });
}
