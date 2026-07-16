// import { mockResolve } from "../lib/mockAdapter";
// import { dashboardStats, recentActivity } from "../lib/fixtures"; go in depth on this 
import { apiClient } from "../lib/apiClient";

export const dashboardService = {
  // GET /dashboard/stats
getStats: () => apiClient.get("/dashboard/stats"),

  // GET /dashboard/activity?limit=5
  getRecentActivity: (limit = 5) =>
    apiClient.get(`/dashboard/activity?limit=${limit}`),

  // GET /circles/:circleId/activity?limit=10
  getCircleActivity: (circleId, limit = 10) =>
    apiClient.get(`/circles/${circleId}/activity?limit=${limit}`),
};


// this is real implementation of the service, but you can also use mockResolve to simulate API responses for testing purposes. For example:
// getStats: () => mockResolve(dashboardStats),
// getRecentActivity: (limit = 5) => mockResolve(recentActivity.slice(0, limit)),
// getCircleActivity: (circleId, limit = 10) => mockResolve(recentActivity.filter(a => a.circleId === circleId).slice(0, limit)),