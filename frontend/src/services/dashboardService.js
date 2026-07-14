import { mockResolve } from "../lib/mockAdapter";
import { dashboardStats, recentActivity } from "../lib/fixtures";
// import { apiClient } from "../lib/apiClient";

export const dashboardService = {
  // GET /dashboard/stats
  getStats: () => mockResolve(dashboardStats),
  // => apiClient.get("/dashboard/stats")

  // GET /dashboard/activity?limit=5
  getRecentActivity: (limit = 5) =>
    mockResolve(recentActivity.slice(0, limit)),
  // => apiClient.get(`/dashboard/activity?limit=${limit}`)

  // GET /circles/:circleId/activity?limit=10
  getCircleActivity: (circleId, limit = 10) =>
    mockResolve(recentActivity.filter((a) => a.circleId === circleId).slice(0, limit)),
  // => apiClient.get(`/circles/${circleId}/activity?limit=${limit}`)
};
