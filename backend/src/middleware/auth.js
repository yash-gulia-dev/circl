import { verifyToken } from "../lib/jwt.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "./asyncHandler.js";
import { prisma } from "../lib/prisma.js";

/**
 * Reads the Bearer token, verifies it, and attaches `req.userId`.
 * Every route except /auth/signup and /auth/login sits behind this.
 */
export const requireAuth = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) throw ApiError.unauthorized();

  try {
    const payload = verifyToken(token);
    req.userId = payload.sub;

    // Fire-and-forget — presence freshness doesn't need to block the request.
    prisma.user
      .update({ where: { id: payload.sub }, data: { lastActiveAt: new Date() } })
      .catch(() => {});

    next();
  } catch {
    throw ApiError.unauthorized("Your session has expired. Please log in again.");
  }
});
