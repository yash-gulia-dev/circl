import { ApiError } from "../utils/ApiError.js";

/**
 * Validates req.body against a zod schema. On failure, throws a 400
 * with per-field messages so the frontend can show inline form errors.
 */
export const validateBody = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    throw ApiError.badRequest(
      "Please check the highlighted fields.",
      result.error.flatten().fieldErrors
    );
  }
  req.body = result.data;
  next();
};
