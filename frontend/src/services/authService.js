import { mockResolve } from "../lib/mockAdapter";
import { currentUser } from "../lib/fixtures";
// import { apiClient } from "../lib/apiClient";

export const authService = {
  // POST /auth/login  { email, password }
  login: (payload) => mockResolve({ token: "mock-token", user: currentUser, ...payload }),
  // => apiClient.post("/auth/login", payload)

  // POST /auth/signup  { name, email, password }
  signup: (payload) =>
    mockResolve({ token: "mock-token", user: { ...currentUser, ...payload } }),
  // => apiClient.post("/auth/signup", payload)
};
