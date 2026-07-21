import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./routes/auth.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import circlesRoutes from "./routes/circles.routes.js";
import friendsRoutes from "./routes/friends.routes.js";
import eventsRoutes from "./routes/events.routes.js";
import notificationsRoutes from "./routes/notifications.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import checkinsRoutes from "./routes/checkins.routes.js";

import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

import messageRoutes from "./routes/chat.routes.js";

export const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/auth", authRoutes);
app.use("/profile", profileRoutes);
app.use("/circles", circlesRoutes);
app.use("/friends", friendsRoutes);
app.use("/events", eventsRoutes);
app.use("/notifications", notificationsRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/checkins", checkinsRoutes);
app.use("/messages", messageRoutes);

app.use(notFoundHandler);
app.use(errorHandler);
