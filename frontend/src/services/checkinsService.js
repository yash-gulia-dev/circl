import { apiClient } from "../lib/apiClient";

export const checkinsService = {
  // GET /circles/:circleId/checkins/today
  getTodayCheckIn: (circleId) =>
    apiClient.get(`/circles/${circleId}/checkins/today`),

  // POST /circles/:circleId/checkins
  createCheckIn: (circleId, payload) =>
    apiClient.post(`/circles/${circleId}/checkins`, payload),
};