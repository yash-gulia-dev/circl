import { ApiError } from "../utils/ApiError.js";

export function notFoundHandler(req, res) {
  res.status(404).json({ message: `Route ${req.method} ${req.path} not found.` });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      message: err.message,
      ...(err.details ? { details: err.details } : {}),
    });
  }

  // Prisma unique-constraint violation
  if (err?.code === "P2002") {
    return res.status(409).json({ message: "That value is already in use." });
  }
  // Prisma "record not found" on relation lookups
  if (err?.code === "P2025") {
    return res.status(404).json({ message: "Not found." });
  }

  console.error(err);
  res.status(500).json({ message: "Something went wrong. Please try again." });
}
