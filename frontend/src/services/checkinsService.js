import { apiClient } from "../lib/apiClient";

export const checkinsService = {
  // GET /checkins/today
  getTodayCheckIn: () => apiClient.get("/checkins/today"),

  // POST /checkins
  createCheckIn: (payload) =>
    apiClient.post("/checkins", payload),
};
