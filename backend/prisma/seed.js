import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

function dayOnly(date) {
  const d = new Date(date);
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

async function main() {
  console.log("Seeding Circl demo data...");
  const passwordHash = await bcrypt.hash("password123", 10);

  // --- Users ---
  const anya = await prisma.user.create({
    data: {
      name: "Anya Kapoor",
      email: "anya@circl.dev",
      passwordHash,
      avatarUrl: "https://i.pravatar.cc/150?img=47",
      bio: "",
    },
  });

  const [rahul, priya, aman, riya, karan] = await Promise.all(
    [
      ["Rahul Mehta", "rahul@circl.dev", "https://i.pravatar.cc/150?img=12"],
      ["Priya Sharma", "priya@circl.dev", "https://i.pravatar.cc/150?img=32"],
      ["Aman Verma", "aman@circl.dev", "https://i.pravatar.cc/150?img=15"],
      ["Riya Kapoor", "riya@circl.dev", "https://i.pravatar.cc/150?img=45"],
      ["Karan Singh", "karan@circl.dev", "https://i.pravatar.cc/150?img=8"],
    ].map(([name, email, avatarUrl]) =>
      prisma.user.create({ data: { name, email, passwordHash, avatarUrl } })
    )
  );

  // Rahul's birthday tomorrow, for the "upcoming events" demo
  await prisma.user.update({
    where: { id: rahul.id },
    data: { birthday: (() => {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      return d;
    })() },
  });

  // --- Friendships ---
  await prisma.friendship.createMany({
    data: [rahul, priya, aman, riya, karan].map((f) => ({
      userAId: anya.id,
      userBId: f.id,
    })),
  });

  // --- Circles ---
  const circleDefs = [
    { name: "Family", type: "Family", emoji: "❤️", members: [riya] },
    { name: "Best Friends", type: "Friends", emoji: "👬", members: [rahul, priya] },
    { name: "Work Team", type: "Work Team", emoji: "💼", members: [aman] },
    { name: "College Buddies", type: "College Friends", emoji: "🎓", members: [karan, priya] },
    { name: "Roommates", type: "Roommates", emoji: "🏠", members: [aman, riya] },
  ];

  const circles = [];
  for (const def of circleDefs) {
    const circle = await prisma.circle.create({
      data: { name: def.name, type: def.type, emoji: def.emoji, ownerId: anya.id },
    });
    await prisma.circleMembership.create({
      data: { userId: anya.id, circleId: circle.id, role: "owner" },
    });
    for (const member of def.members) {
      await prisma.circleMembership.create({
        data: { userId: member.id, circleId: circle.id, role: "member" },
      });
    }
    circles.push(circle);
  }

  const [family, bestFriends, workTeam] = circles;

  // --- Check-ins: 12-day streak for Anya ---
  for (let i = 0; i < 12; i++) {
    await prisma.checkIn.create({
      data: {
        userId: anya.id,
        mood: "good",
        note: i === 0 ? "Feeling happy and grateful today!" : null,
        day: dayOnly(daysAgo(i)),
        createdAt: daysAgo(i),
      },
    });
  }

  // --- A memory + activity feed ---
  const memory = await prisma.memory.create({
    data: {
      circleId: bestFriends.id,
      uploaderId: priya.id,
      imageUrl:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop",
      caption: "Sunset at Manali trip",
      createdAt: daysAgo(0),
    },
  });

  await prisma.activity.createMany({
    data: [
      {
        actorId: anya.id,
        circleId: family.id,
        type: "checkin",
        message: "Feeling happy and grateful today!",
        createdAt: new Date(Date.now() - 2 * 60 * 1000),
      },
      {
        actorId: priya.id,
        circleId: bestFriends.id,
        type: "memory",
        message: "Sunset at Manali trip",
        metadata: { thumbnailUrl: memory.imageUrl },
        createdAt: new Date(Date.now() - 60 * 60 * 1000),
      },
      {
        actorId: aman.id,
        circleId: workTeam.id,
        type: "joined_circle",
        message: "Work Team",
        createdAt: daysAgo(0),
      },
    ],
  });

  // --- Notifications ---
  await prisma.notification.createMany({
    data: [
      {
        userId: anya.id,
        type: "new_memory",
        message: "Priya Sharma uploaded a new memory in Best Friends",
        createdAt: new Date(Date.now() - 90 * 60 * 1000),
      },
      {
        userId: anya.id,
        type: "upcoming_birthday",
        message: "Rahul's birthday is tomorrow",
        createdAt: daysAgo(0),
      },
    ],
  });

  console.log("Done. Demo login: anya@circl.dev / password123");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
