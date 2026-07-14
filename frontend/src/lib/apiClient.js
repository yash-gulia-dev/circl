/**
 * Central HTTP client.
 *
 * Every service module goes through this file, so once the backend
 * (Express + JWT) exists, this is the ONLY place that needs to change:
 * base URL, auth header injection, and error shape.
 * this is indeed crazy
 */


const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api"; // default to relative path for dev proxy

class ApiError extends Error {
  constructor(message, status, payload) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

function getAuthToken() {
  // Backend will issue a JWT on login; stored client-side (memory or
  // httpOnly cookie depending on final auth decision) and read here.
  return localStorage.getItem("circl_token");
}

async function request(path, { method = "GET", body, headers, ...rest } = {}) {
  const token = getAuthToken();

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    ...rest,
  });

  let payload = null;
  const text = await response.text();
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = text;
    }
  }

  if (!response.ok) {
    throw new ApiError(
      payload?.message || "Something went wrong. Please try again.",
      response.status,
      payload
    );
  }

  return payload;
}

export const apiClient = {
  get: (path, opts) => request(path, { ...opts, method: "GET" }),
  post: (path, body, opts) => request(path, { ...opts, method: "POST", body }),
  patch: (path, body, opts) => request(path, { ...opts, method: "PATCH", body }),
  put: (path, body, opts) => request(path, { ...opts, method: "PUT", body }),
  delete: (path, opts) => request(path, { ...opts, method: "DELETE" }),
};

export { ApiError };
