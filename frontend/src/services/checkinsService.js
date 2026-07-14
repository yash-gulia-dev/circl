import { mockResolve } from "../lib/mockAdapter";
// import { apiClient } from "../lib/apiClient";

export const checkinsService = {
  // GET /checkins/today
  getTodayCheckIn: () => mockResolve(null),
  // => apiClient.get("/checkins/today")

  // POST /checkins
  createCheckIn: (payload) =>
    mockResolve({ id: `chk_${Date.now()}`, createdAt: new Date().toISOString(), ...payload }),
  // => apiClient.post("/checkins", payload)
};
