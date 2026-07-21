import { prisma } from "../lib/prisma.js";

export function registerChatHandlers(io, socket) {
  socket.on("join-circle", async (circleId) => {
    try {
      const membership = await prisma.circleMembership.findUnique({
        where: {
          userId_circleId: {
            userId: socket.userId,
            circleId,
          },
        },
      });

      if (!membership) {
        return socket.emit("error", {
          message: "You are not a member of this circle.",
        });
      }

      socket.join(circleId);

      console.log(
        `User ${socket.userId} joined circle ${circleId}`
      );

      socket.emit("joined-circle", {
        circleId,
      });

      console.log(socket.userId);
console.log(circleId);
console.log(membership);

    } catch (error) {
      console.error(error);

      socket.emit("join-circle:error", {
        message: "Failed to join circle.",
      });
    }
  });
}