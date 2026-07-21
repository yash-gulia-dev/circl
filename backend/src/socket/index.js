import { registerChatHandlers } from "./chat.socket.js";

export function registerSocket(io) {
  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    registerChatHandlers(io, socket);

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });
}