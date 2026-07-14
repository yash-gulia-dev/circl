import { prisma } from "../lib/prisma.js";

function toDayKey(date) {
  return new Date(date).toISOString().slice(0, 10);
}

/**
 * Counts consecutive calendar days, ending today, that appear in
 * `dayKeys`. Used for both a user's personal check-in streak and a
 * circle's "days together" streak.
 *
 * This is intentionally simple for v1 — it does not yet handle
 * timezones per-user (everything is UTC calendar days). Revisit once
 * user-local timezones are stored.
 */
function countConsecutiveDays(dayKeys) {
  const days = new Set(dayKeys);
  let streak = 0;
  const cursor = new Date();
  cursor.setUTCHours(0, 0, 0, 0);

  while (days.has(toDayKey(cursor))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  return streak;
}

export async function getUserCheckInStreak(userId) {
  const checkIns = await prisma.checkIn.findMany({
    where: { userId },
    orderBy: { day: "desc" },
    take: 400, // plenty for any realistic streak
    select: { day: true },
  });

  return countConsecutiveDays(checkIns.map((c) => toDayKey(c.day)));
}

/**
 * A circle's streak = consecutive days with at least one check-in from
 * ANY member, memory upload, or chat message in that circle.
 */
export async function getCircleStreak(circleId) {
  const [checkIns, memories, messages] = await Promise.all([
    prisma.circleMembership.findMany({
      where: { circleId },
      select: { userId: true },
    }),
    prisma.memory.findMany({
      where: { circleId },
      orderBy: { createdAt: "desc" },
      take: 400,
      select: { createdAt: true },
    }),
    prisma.message.findMany({
      where: { circleId },
      orderBy: { createdAt: "desc" },
      take: 400,
      select: { createdAt: true },
    }),
  ]);

  const memberIds = checkIns.map((m) => m.userId);
  const memberCheckIns = memberIds.length
    ? await prisma.checkIn.findMany({
        where: { userId: { in: memberIds } },
        orderBy: { day: "desc" },
        take: 400,
        select: { day: true },
      })
    : [];

  const dayKeys = [
    ...memberCheckIns.map((c) => toDayKey(c.day)),
    ...memories.map((m) => toDayKey(m.createdAt)),
    ...messages.map((m) => toDayKey(m.createdAt)),
  ];

  return countConsecutiveDays(dayKeys);
}
