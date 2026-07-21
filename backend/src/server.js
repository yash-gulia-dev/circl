import "dotenv/config";
import http from "http";
// import { Server } from "socket.io";
import { initializeSocket } from "./socket.js";
import { socketAuth } from "./middleware/socketAuth.js";
import { app } from "./app.js";

const PORT = process.env.PORT || 4000;

const server = http.createServer(app);

// const io = new Server(server, {  The creation logic (new Server(...)) is no longer in this file. It has been moved to a separate file called socket.js.
//   cors: {
//     origin: process.env.CLIENT_ORIGIN,
//     credentials: true,
//   },
// });

// Benefit
// Better Organization,Socket.io logic is separated into its own file (socket.js)
// Reusable,"You can now import getIO() from any file (controllers, routes, services)"
// Scalable,"Easier to manage when your app grows (add rooms, middleware, events, etc.)"
// Avoids circular imports,Common problem in bigger Node.js apps
// Clear initialization point,You can clearly see where Socket.io is initialized

const io = initializeSocket(server);

import { registerSocket } from "./socket/index.js";

io.use(socketAuth);

registerSocket(io);

server.listen(PORT, () => {
  console.log(`Circl API listening on http://localhost:${PORT}`);
});

// io.on("connection", (socket) => {
//   console.log(`User connected: ${socket.id}`);

//   socket.on("disconnect", () => {
//     console.log(`User disconnected: ${socket.id}`);
//   });

//   socket.on("join-circle", (circleId) => {
//   socket.join(circleId);

//   console.log(`${socket.id} joined ${circleId}`);
// });

// });