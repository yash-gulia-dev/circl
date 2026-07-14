import { prisma } from "../lib/prisma.js";

/**
 * Given a date that only really carries month/day (birthday,
 * anniversary, important date), returns the next time that month/day
 * occurs from `from` onward — this year if it hasn't passed, otherwise
 * next year. The stored year is irrelevant for recurrence.
 */
function nextOccurrence(monthDay, from = new Date()) {
  const next = new Date(from);
  next.setHours(0, 0, 0, 0);
  next.setMonth(monthDay.getMonth(), monthDay.getDate());
  if (next < from) next.setFullYear(next.getFullYear() + 1);
  return next;
}

function withinWindow(date, from, to) {
  return date >= from && date <= to;
}

/**
 * Aggregates everything that should show up as an "upcoming event":
 * - Circle events created directly (Event table)
 * - Friends' birthdays (recurring, from User.birthday)
 * - The user's own important dates (anniversary, custom dates)
 *
 * All three are normalized into one shape so the frontend renders them
 * identically regardless of source.
 */
export async function getUpcomingEvents(userId, days = 7) {
  const from = new Date();
  const to = new Date(from.getTime() + days * 24 * 60 * 60 * 1000);

  const [circleEvents, friendships, importantDates, me] = await Promise.all([
    prisma.event.findMany({
      where: {
        date: { gte: from, lte: to },
        circle: { memberships: { some: { userId } } },
      },
      orderBy: { date: "asc" },
    }),
    prisma.friendship.findMany({
      where: { OR: [{ userAId: userId }, { userBId: userId }] },
      include: {
        userA: { select: { id: true, name: true, avatarUrl: true, birthday: true } },
        userB: { select: { id: true, name: true, avatarUrl: true, birthday: true } },
      },
    }),
    prisma.importantDate.findMany({ where: { userId } }),
    prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, avatarUrl: true, anniversary: true },
    }),
  ]);

  const events = circleEvents.map((e) => ({
    id: e.id,
    title: e.title,
    type: e.type,
    date: e.date.toISOString(),
    participants: [], // populated by the frontend from circle membership if needed
  }));

  for (const f of friendships) {
    const friend = f.userAId === userId ? f.userB : f.userA;
    if (!friend.birthday) continue;
    const occurs = nextOccurrence(new Date(friend.birthday), from);
    if (withinWindow(occurs, from, to)) {
      events.push({
        id: `birthday_${friend.id}`,
        title: `${friend.name}'s Birthday`,
        type: "birthday",
        date: occurs.toISOString(),
        participants: [
          { id: friend.id, name: friend.name, avatarUrl: friend.avatarUrl },
        ],
      });
    }
  }

  if (me?.anniversary) {
    const occurs = nextOccurrence(new Date(me.anniversary), from);
    if (withinWindow(occurs, from, to)) {
      events.push({
        id: `anniversary_${me.id}`,
        title: "Your Anniversary",
        type: "anniversary",
        date: occurs.toISOString(),
        participants: [{ id: me.id, name: me.name, avatarUrl: me.avatarUrl }],
      });
    }
  }

  for (const d of importantDates) {
    const occurs = nextOccurrence(new Date(d.date), from);
    if (withinWindow(occurs, from, to)) {
      events.push({
        id: `important_${d.id}`,
        title: d.label,
        type: "event",
        date: occurs.toISOString(),
        participants: [],
      });
    }
  }

  return events.sort((a, b) => new Date(a.date) - new Date(b.date));
}
