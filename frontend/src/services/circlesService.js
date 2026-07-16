import { apiClient } from "../lib/apiClient";

export const circlesService = {
  // GET /circles
  getCircles: () => apiClient.get("/circles"),

  // GET /circles/:id
  getCircleById: (id) => { return apiClient.get(`/circles/${id}`);
  },


  // POST /circles
  createCircle: (payload) =>
     apiClient.post("/circles", payload),

  addMember: (circleId, userId) =>
  apiClient.post(`/circles/${circleId}/members`, {
    userId,
  }),
};
