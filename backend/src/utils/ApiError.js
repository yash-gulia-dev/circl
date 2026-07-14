/**
 * Thrown by controllers/services for any expected failure
 * (validation, auth, not found, conflict). Caught by the central
 * error handler and turned into a consistent JSON error shape.
 */
export class ApiError extends Error {
  constructor(statusCode, message, details) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }

  static badRequest(message, details) {
    return new ApiError(400, message, details);
  }
  static unauthorized(message = "Please log in to continue.") {
    return new ApiError(401, message);
  }
  static forbidden(message = "You don't have access to this.") {
    return new ApiError(403, message);
  }
  static notFound(message = "Not found.") {
    return new ApiError(404, message);
  }
  static conflict(message) {
    return new ApiError(409, message);
  }
}
