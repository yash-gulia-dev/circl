import { apiClient } from "../lib/apiClient";

export const memoriesService = {
  // GET /circles/:circleId/memories
  getMemories: (circleId) => apiClient.get(`/circles/${circleId}/memories`),

  // POST /circles/:circleId/memories
  createMemory: (circleId, payload) =>
    apiClient.post(`/circles/${circleId}/memories`, payload)
};
