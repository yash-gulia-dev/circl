import { mockResolve } from "../lib/mockAdapter";
import { memoriesByCircle } from "../lib/fixtures";
// import { apiClient } from "../lib/apiClient";

export const memoriesService = {
  // GET /circles/:circleId/memories
  getMemories: (circleId) => mockResolve(memoriesByCircle[circleId] ?? []),
  // => apiClient.get(`/circles/${circleId}/memories`)

  // POST /circles/:circleId/memories
  createMemory: (circleId, payload) =>
    mockResolve({ id: `m_${Date.now()}`, circleId, createdAt: new Date().toISOString(), ...payload }),
  // => apiClient.post(`/circles/${circleId}/memories`, payload)
};
