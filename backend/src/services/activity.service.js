import { prisma } from "../lib/prisma.js";

/**
 * Central place that writes to the Activity feed. Anything that should
 * show up in "Recent Activity" on the dashboard/circle page goes
 * through here, so the feed's shape stays consistent no matter which
 * route triggered it.
 *
 * `tx` lets callers pass a Prisma transaction client so the activity
 * row is written atomically with the action that caused it.
 */
export async function logActivity(
  { actorId, circleId, type, message, metadata },
  tx = prisma
) {
  return tx.activity.create({
    data: { actorId, circleId, type, message, metadata },
  });
}
