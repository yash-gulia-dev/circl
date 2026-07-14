import { mockResolve } from "../lib/mockAdapter";
import { circles, circleDetails } from "../lib/fixtures";
// import { apiClient } from "../lib/apiClient";

export const circlesService = {
  // GET /circles
  getCircles: () => mockResolve(circles),
  // => apiClient.get("/circles")

  // GET /circles/:id
  getCircleById: (id) => {
    const summary = circles.find((c) => c.id === id);
    if (!summary) return mockResolve(null);
    return mockResolve({ ...summary, ...circleDetails[id] });
  },
  // => apiClient.get(`/circles/${id}`)

  // POST /circles
  createCircle: (payload) =>
    mockResolve({ id: `c_${Date.now()}`, ...payload }),
  // => apiClient.post("/circles", payload)

  // POST /circles/:id/members
  addMember: (circleId, userId) =>
    mockResolve({ circleId, userId, joined: true }),
  // => apiClient.post(`/circles/${circleId}/members`, { userId })
};
